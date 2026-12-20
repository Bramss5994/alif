package com.famille.alif;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageInstaller;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

/**
 * Mises à jour à distance d'Alif (créée par Ibrahim.o).
 * - Contenu (leçons, design) : web.zip téléchargé et appliqué sans réinstaller.
 * - Appli : APK téléchargé, vérifié (SHA-256) puis installé par le système.
 * Source : la dernière release GitHub (version.json).
 */
public class Updater {
    public static final String FEED = "https://github.com/Bramss5994/alif/releases/latest/download/version.json";
    public static final String ACTION_INSTALL = "com.famille.alif.DO_INSTALL";
    public static final String ACTION_STATUS = "com.famille.alif.INSTALL_STATUS";

    public interface Emitter { void emit(String json); }

    private final Context ctx;
    private final SharedPreferences prefs;
    private final Emitter emitter;
    private static volatile boolean busy = false;

    public Updater(Context ctx, Emitter emitter) {
        this.ctx = ctx.getApplicationContext();
        this.prefs = ctx.getSharedPreferences("alif", Context.MODE_PRIVATE);
        this.emitter = emitter;
    }

    /* ---------- versions ---------- */
    public long appCode() {
        try {
            PackageInfo p = ctx.getPackageManager().getPackageInfo(ctx.getPackageName(), 0);
            return Build.VERSION.SDK_INT >= 28 ? p.getLongVersionCode() : p.versionCode;
        } catch (Exception e) { return 0; }
    }
    public String appName() {
        try { return ctx.getPackageManager().getPackageInfo(ctx.getPackageName(), 0).versionName; } catch (Exception e) { return "?"; }
    }
    public int bundledWeb() {
        try (InputStream in = ctx.getAssets().open("web/build.json")) {
            return new JSONObject(readAll(in)).optInt("web", 0);
        } catch (Exception e) { return 0; }
    }
    private File webDir() { return new File(ctx.getFilesDir(), "web"); }
    public int installedWeb() {
        return new File(webDir(), "index.html").exists() ? prefs.getInt("webVersion", 0) : 0;
    }
    public int currentWeb() { return Math.max(bundledWeb(), installedWeb()); }
    public String webUrl() {
        if (installedWeb() > bundledWeb()) return Uri.fromFile(new File(webDir(), "index.html")).toString();
        return "file:///android_asset/web/index.html";
    }
    public String info() {
        try {
            JSONObject o = new JSONObject();
            o.put("app", appName()); o.put("code", appCode()); o.put("web", currentWeb());
            o.put("apkReady", hasPendingApk());
            return o.toString();
        } catch (Exception e) { return "{}"; }
    }

    /* ---------- vérification ---------- */
    public void check(final boolean manual) { check(manual, null); }
    public void check(final boolean manual, final Runnable done) {
        if (busy) { if (done != null) done.run(); return; }
        busy = true;
        new Thread(() -> {
            try {
                JSONObject v = new JSONObject(get(FEED));
                prefs.edit().putLong("lastCheck", System.currentTimeMillis()).apply();
                String notes = v.optString("notes", "");
                JSONObject apk = v.optJSONObject("android");
                JSONObject web = v.optJSONObject("web");
                if (apk != null && apk.optLong("code", 0) > appCode()) {
                    downloadApk(apk, notes);
                } else if (web != null && web.optInt("version", 0) > currentWeb() && appCode() >= web.optLong("minCode", 0)) {
                    downloadWeb(web, notes);
                } else if (hasPendingApk()) {
                    emit("{\"type\":\"apk\",\"status\":\"ready\",\"notes\":" + JSONObject.quote(prefs.getString("apkNotes", "")) + "}");
                } else if (manual) {
                    emit("{\"type\":\"none\"}");
                }
            } catch (Exception e) {
                if (manual) emit("{\"type\":\"error\",\"message\":" + JSONObject.quote(String.valueOf(e.getMessage())) + "}");
            } finally { busy = false; if (done != null) done.run(); }
        }).start();
    }

    /* ---------- contenu (web.zip) ---------- */
    private void downloadWeb(JSONObject web, String notes) throws Exception {
        File zip = new File(ctx.getCacheDir(), "web.zip");
        download(web.getString("url"), zip);
        checkSha(zip, web.optString("sha256", ""));
        File tmp = new File(ctx.getFilesDir(), "web_new");
        deleteAll(tmp);
        unzip(zip, tmp);
        if (!new File(tmp, "index.html").exists()) throw new Exception("archive incomplète");
        File dst = webDir();
        deleteAll(dst);
        if (!tmp.renameTo(dst)) throw new Exception("installation impossible");
        zip.delete();
        int ver = web.getInt("version");
        prefs.edit().putInt("webVersion", ver).apply();
        notifyUser("Alif a été mis à jour ✨", notes.isEmpty() ? "Nouvelles leçons et améliorations." : notes, false);
        emit("{\"type\":\"web\",\"status\":\"ready\",\"version\":" + ver + ",\"notes\":" + JSONObject.quote(notes) + "}");
    }

    /* ---------- appli (APK) ---------- */
    private File apkFile() { return new File(ctx.getCacheDir(), "alif-update.apk"); }
    public boolean hasPendingApk() {
        return apkFile().exists() && prefs.getLong("apkCode", 0) > appCode();
    }
    private void downloadApk(JSONObject apk, String notes) throws Exception {
        long code = apk.getLong("code");
        if (!(hasPendingApk() && prefs.getLong("apkCode", 0) == code)) {
            File f = apkFile();
            download(apk.getString("url"), f);
            checkSha(f, apk.optString("sha256", ""));
            prefs.edit().putLong("apkCode", code).putString("apkNotes", notes).apply();
        }
        notifyUser("Nouvelle version d’Alif prête", "Version " + apk.optString("version", "") + " — touchez pour l’installer.", true);
        emit("{\"type\":\"apk\",\"status\":\"ready\",\"version\":" + JSONObject.quote(apk.optString("version", "")) + ",\"notes\":" + JSONObject.quote(notes) + "}");
    }

    /** Installe l'APK téléchargé (le système affiche sa confirmation si nécessaire). */
    public void install(final android.app.Activity act) {
        if (!hasPendingApk()) { emit("{\"type\":\"none\"}"); return; }
        if (Build.VERSION.SDK_INT >= 26 && !ctx.getPackageManager().canRequestPackageInstalls()) {
            try {
                act.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + ctx.getPackageName())));
            } catch (Exception ignored) { }
            emit("{\"type\":\"apk\",\"status\":\"permission\"}");
            return;
        }
        new Thread(() -> {
            try {
                PackageInstaller pi = ctx.getPackageManager().getPackageInstaller();
                PackageInstaller.SessionParams p = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
                p.setAppPackageName(ctx.getPackageName());
                if (Build.VERSION.SDK_INT >= 31) p.setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED);
                int id = pi.createSession(p);
                try (PackageInstaller.Session s = pi.openSession(id)) {
                    File f = apkFile();
                    try (OutputStream out = s.openWrite("alif.apk", 0, f.length()); InputStream in = new FileInputStream(f)) {
                        byte[] buf = new byte[65536]; int n;
                        while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
                        s.fsync(out);
                    }
                    Intent i = new Intent(ctx, MainActivity.class).setAction(ACTION_STATUS);
                    int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
                    PendingIntent pend = PendingIntent.getActivity(ctx, 7, i, flags);
                    s.commit(pend.getIntentSender());
                }
                emit("{\"type\":\"apk\",\"status\":\"installing\"}");
            } catch (Exception e) {
                emit("{\"type\":\"error\",\"message\":" + JSONObject.quote(String.valueOf(e.getMessage())) + "}");
            }
        }).start();
    }

    /* ---------- notification ---------- */
    public void notifyUser(String title, String text, boolean install) {
        try {
            NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;
            if (Build.VERSION.SDK_INT >= 26) {
                nm.createNotificationChannel(new NotificationChannel("maj", "Mises à jour", NotificationManager.IMPORTANCE_DEFAULT));
            }
            Intent i = new Intent(ctx, MainActivity.class).setAction(install ? ACTION_INSTALL : Intent.ACTION_MAIN)
                    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
            int fl = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
            PendingIntent pi = PendingIntent.getActivity(ctx, install ? 8 : 9, i, fl);
            Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(ctx, "maj") : new Notification.Builder(ctx);
            b.setSmallIcon(R.drawable.ic_stat).setContentTitle(title).setContentText(text)
                    .setStyle(new Notification.BigTextStyle().bigText(text)).setContentIntent(pi).setAutoCancel(true);
            nm.notify(install ? 2 : 1, b.build());
        } catch (Exception ignored) { }
    }

    /* ---------- outils ---------- */
    private void emit(String json) { if (emitter != null) emitter.emit(json); }

    private static HttpURLConnection open(String url) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(15000); c.setReadTimeout(60000);
        c.setInstanceFollowRedirects(true);
        c.setRequestProperty("User-Agent", "Alif-Updater");
        c.setRequestProperty("Cache-Control", "no-cache");
        return c;
    }
    private static String get(String url) throws Exception {
        HttpURLConnection c = open(url);
        if (c.getResponseCode() != 200) throw new Exception("HTTP " + c.getResponseCode());
        try (InputStream in = c.getInputStream()) { return readAll(in); }
    }
    private static void download(String url, File dst) throws Exception {
        HttpURLConnection c = open(url);
        if (c.getResponseCode() != 200) throw new Exception("HTTP " + c.getResponseCode());
        File part = new File(dst.getPath() + ".part");
        try (InputStream in = c.getInputStream(); OutputStream out = new FileOutputStream(part)) {
            byte[] buf = new byte[65536]; int n;
            while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
        }
        if (dst.exists()) dst.delete();
        if (!part.renameTo(dst)) throw new Exception("écriture impossible");
    }
    private static void checkSha(File f, String expected) throws Exception {
        if (expected == null || expected.isEmpty()) return;
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        try (InputStream in = new FileInputStream(f)) {
            byte[] buf = new byte[65536]; int n;
            while ((n = in.read(buf)) > 0) md.update(buf, 0, n);
        }
        StringBuilder sb = new StringBuilder();
        for (byte b : md.digest()) sb.append(String.format("%02x", b));
        if (!sb.toString().equalsIgnoreCase(expected)) { f.delete(); throw new Exception("fichier corrompu"); }
    }
    private static void unzip(File zip, File dir) throws Exception {
        dir.mkdirs();
        String root = dir.getCanonicalPath() + File.separator;
        try (ZipInputStream z = new ZipInputStream(new FileInputStream(zip))) {
            ZipEntry e; byte[] buf = new byte[65536];
            while ((e = z.getNextEntry()) != null) {
                File out = new File(dir, e.getName());
                if (!out.getCanonicalPath().startsWith(root)) throw new Exception("archive invalide");
                if (e.isDirectory()) { out.mkdirs(); continue; }
                out.getParentFile().mkdirs();
                try (OutputStream o = new FileOutputStream(out)) { int n; while ((n = z.read(buf)) > 0) o.write(buf, 0, n); }
            }
        }
    }
    private static void deleteAll(File f) {
        if (f.isDirectory()) { File[] l = f.listFiles(); if (l != null) for (File c : l) deleteAll(c); }
        f.delete();
    }
    private static String readAll(InputStream in) throws Exception {
        BufferedReader r = new BufferedReader(new InputStreamReader(in, "UTF-8"));
        StringBuilder sb = new StringBuilder(); String line;
        while ((line = r.readLine()) != null) sb.append(line).append('\n');
        return sb.toString();
    }
}
