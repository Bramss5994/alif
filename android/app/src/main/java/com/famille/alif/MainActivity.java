package com.famille.alif;

import android.app.Activity;
import android.app.UiModeManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.util.Locale;

public class MainActivity extends Activity implements TextToSpeech.OnInitListener {
    private WebView web;
    private TextToSpeech tts;
    private volatile String ttsState = "init";
    private String pendingText;
    private float pendingRate = 0.85f;
    private SharedPreferences prefs;
    private boolean skipResume = false;
    private Updater updater;
    private boolean checkedOnce = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        prefs = getSharedPreferences("alif", MODE_PRIVATE);
        web = new WebView(this);
        web.setBackgroundColor(0xFF0E3F3B);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setAllowFileAccess(true);
        updater = new Updater(this, json -> runOnUiThread(() -> {
            if (web != null) web.evaluateJavascript("window.alifUpdate && window.alifUpdate(" + json + ")", null);
        }));
        web.setWebViewClient(new WebViewClient() {
            @Override public void onPageFinished(WebView v, String url) {
                if (!checkedOnce) { checkedOnce = true; updater.check(false); }
            }
        });
        web.addJavascriptInterface(new Bridge(), "AlifAndroid");
        setContentView(web);
        web.setFocusable(true);
        web.setFocusableInTouchMode(true);
        web.requestFocus();
        web.loadUrl(updater.webUrl());
        tts = new TextToSpeech(this, this);
        immersive();
        UpdateJob.schedule(this);
        if (android.os.Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 3);
        }
        handleIntent(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleIntent(intent);
    }

    /* Notification « installer » et retour du système d'installation */
    private void handleIntent(Intent i) {
        if (i == null || i.getAction() == null) return;
        if (Updater.ACTION_INSTALL.equals(i.getAction())) {
            skipResume = true;
            updater.install(this);
        } else if (Updater.ACTION_STATUS.equals(i.getAction())) {
            int st = i.getIntExtra(android.content.pm.PackageInstaller.EXTRA_STATUS, -999);
            if (st == android.content.pm.PackageInstaller.STATUS_PENDING_USER_ACTION) {
                Intent confirm = i.getParcelableExtra(Intent.EXTRA_INTENT);
                if (confirm != null) { skipResume = true; startActivity(confirm.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); }
            } else if (st != android.content.pm.PackageInstaller.STATUS_SUCCESS && web != null) {
                web.evaluateJavascript("window.alifUpdate && window.alifUpdate({type:'error',message:'installation annulée'})", null);
            }
        }
    }

    /* Plein écran immersif : barres système masquées, réapparaissent d'un glissement */
    @SuppressWarnings("deprecation")
    private void immersive() {
        if (android.os.Build.VERSION.SDK_INT >= 30) {
            android.view.WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(android.view.WindowInsets.Type.systemBars());
                c.setSystemBarsBehavior(android.view.WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                android.view.View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | android.view.View.SYSTEM_UI_FLAG_FULLSCREEN
                | android.view.View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | android.view.View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) immersive();
    }

    @Override
    public void onInit(int status) {
        if (status != TextToSpeech.SUCCESS) { ttsState = "error"; return; }
        int r = tts.setLanguage(new Locale("ar"));
        if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) {
            r = tts.setLanguage(new Locale("ar", "SA"));
        }
        ttsState = (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) ? "missing" : "ok";
        if ("ok".equals(ttsState) && pendingText != null) { say(pendingText, pendingRate); pendingText = null; }
    }

    private void say(String text, float rate) {
        tts.setSpeechRate(rate);
        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "alif");
    }

    private boolean isTv() {
        UiModeManager ui = (UiModeManager) getSystemService(Context.UI_MODE_SERVICE);
        if (ui != null && ui.getCurrentModeType() == Configuration.UI_MODE_TYPE_TELEVISION) return true;
        PackageManager pm = getPackageManager();
        return pm.hasSystemFeature(PackageManager.FEATURE_LEANBACK) || pm.hasSystemFeature("android.software.leanback");
    }

    class Bridge {
        @JavascriptInterface public boolean isTV() { return isTv(); }
        @JavascriptInterface public String load() { return prefs.getString("data", null); }
        @JavascriptInterface public void save(String data) { prefs.edit().putString("data", data).apply(); }
        @JavascriptInterface public void speak(String text, float rate) {
            if ("ok".equals(ttsState)) say(text, rate);
            else if ("init".equals(ttsState)) { pendingText = text; pendingRate = rate; }
        }
        @JavascriptInterface public void stop() { if (tts != null && "ok".equals(ttsState)) tts.stop(); }
        @JavascriptInterface public String ttsStatus() {
            switch (ttsState) {
                case "ok": return "Voix arabe d’Android : prête ✔";
                case "missing": return "Aucune voix arabe installée. Ouvre les réglages de la voix ci-dessous, choisis « Services de reconnaissance vocale de Google », puis installe la langue arabe.";
                case "init": return "La voix se prépare…";
                default: return "Pas de synthèse vocale sur cet appareil. Installe « Services de reconnaissance et de synthèse vocales de Google » depuis le Play Store.";
            }
        }
        @JavascriptInterface public String appInfo() { return updater.info(); }
        @JavascriptInterface public void checkUpdate() { updater.check(true); }
        @JavascriptInterface public void installUpdate() { skipResume = true; runOnUiThread(() -> updater.install(MainActivity.this)); }
        @JavascriptInterface public void reloadApp() { runOnUiThread(() -> web.loadUrl(updater.webUrl())); }
        @JavascriptInterface public void openTtsSettings() {
            skipResume = true;
            runOnUiThread(() -> {
                try { startActivity(new Intent("com.android.settings.TTS_SETTINGS").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); }
                catch (Exception e) {
                    try { startActivity(new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA)); } catch (Exception ignored) { }
                }
            });
        }
    }

    /* On revient dans l'appli après l'avoir quittée : retour à l'accueil, avec le marque-page */
    @Override
    protected void onRestart() {
        super.onRestart();
        if (skipResume) { skipResume = false; return; }
        if (web != null) web.evaluateJavascript("window.alifResume && window.alifResume()", null);
        long last = prefs.getLong("lastCheck", 0);
        if (System.currentTimeMillis() - last > 3 * 3600 * 1000L) updater.check(false);
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (tts != null && !"ok".equals(ttsState) && !"init".equals(ttsState)) {
            tts.shutdown(); ttsState = "init"; tts = new TextToSpeech(this, this);
        }
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.alifBack ? window.alifBack() : false", v -> {
            if (!"true".equals(v)) finish();
        });
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
