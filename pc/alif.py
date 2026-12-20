"""Alif — Lire et écrire l'arabe (application Windows).
Créée par Ibrahim.o

Fenêtre native (pywebview / Edge WebView2) + voix arabe Microsoft (edge-tts).
Progression enregistrée dans %APPDATA%\\Alif\\progress.json
"""
import asyncio
import base64
import hashlib
import json
import os
import sys
import subprocess
import threading
import time
import urllib.request
import zipfile
import io

import webview

PC_VERSION = 2   # version du programme PC (augmentée à chaque changement de alif.py)
FEED = "https://github.com/Bramss5994/alif/releases/latest/download/version.json"
VOICE = "ar-SA-HamedNeural"   # autre voix possible : "ar-SA-ZariyahNeural" (femme)
APP_TITLE = "Alif — Lire et écrire l'arabe · créée par Ibrahim.o"


def base_dir():
    return getattr(sys, "_MEIPASS", os.path.dirname(os.path.abspath(__file__)))


DATA_DIR = os.path.join(os.environ.get("APPDATA") or os.path.expanduser("~"), "Alif")
FROZEN = getattr(sys, "frozen", False)


def _web_version(d):
    try:
        with open(os.path.join(d, "build.json"), encoding="utf-8") as f:
            return int(json.load(f).get("web", 0))
    except Exception:
        return 0


def current_web_dir():
    """Le contenu le plus récent : celui livré avec l'appli ou celui téléchargé."""
    bundled, dl = os.path.join(base_dir(), "web"), os.path.join(DATA_DIR, "web")
    if os.path.exists(os.path.join(dl, "index.html")) and _web_version(dl) > _web_version(bundled):
        return dl
    return bundled


def _http(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Alif-Updater", "Cache-Control": "no-cache"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def _sha_ok(blob, expected):
    return not expected or hashlib.sha256(blob).hexdigest().lower() == expected.lower()
AUDIO_DIR = os.path.join(DATA_DIR, "audio")
PROGRESS = os.path.join(DATA_DIR, "progress.json")

try:
    import edge_tts  # type: ignore
except Exception:  # pas installé : la voix Windows sera utilisée
    edge_tts = None


def _rate_str(rate):
    pct = int(round((float(rate) - 1.0) * 100))
    return f"{pct:+d}%"


def _audio_path(text, rate):
    key = hashlib.sha1(f"{VOICE}|{_rate_str(rate)}|{text}".encode("utf-8")).hexdigest()
    return os.path.join(AUDIO_DIR, key + ".mp3")


def _generate(text, rate):
    path = _audio_path(text, rate)
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return path
    if edge_tts is None:
        return None
    tmp = path + ".part"

    async def run():
        await edge_tts.Communicate(text, VOICE, rate=_rate_str(rate)).save(tmp)

    asyncio.run(run())
    if os.path.exists(tmp) and os.path.getsize(tmp) > 0:
        os.replace(tmp, path)
        return path
    return None


class Api:
    _lock = threading.Lock()
    _checking = False

    # ---------- mises à jour à distance ----------
    def app_info(self):
        return {"app": "PC %d" % PC_VERSION, "web": _web_version(current_web_dir())}

    def _emit(self, ev):
        try:
            webview.windows[0].evaluate_js("window.alifUpdate && window.alifUpdate(%s)" % json.dumps(ev))
            if ev.get("type") in ("web", "pc"):
                webview.windows[0].set_title(APP_TITLE + "  —  mise à jour prête")
        except Exception:
            pass

    def check_update(self, manual=False):
        if Api._checking:
            return False
        threading.Thread(target=self._check, args=(bool(manual),), daemon=True).start()
        return True

    def _check(self, manual):
        Api._checking = True
        try:
            data = json.loads(_http(FEED).decode("utf-8"))
            notes = data.get("notes", "")
            pc, web = data.get("pc") or {}, data.get("web") or {}
            if not FROZEN and int(pc.get("version", 0)) > PC_VERSION:
                blob = _http(pc["url"])
                if not _sha_ok(blob, pc.get("sha256")):
                    raise ValueError("fichier corrompu")
                with zipfile.ZipFile(io.BytesIO(blob)) as z:
                    for name in z.namelist():
                        if name.endswith("/") or ".." in name or name.startswith("/"):
                            continue
                        dst = os.path.join(base_dir(), name)
                        os.makedirs(os.path.dirname(dst), exist_ok=True)
                        with open(dst, "wb") as f:
                            f.write(z.read(name))
                self._emit({"type": "pc", "status": "ready", "notes": notes})
            elif int(web.get("version", 0)) > _web_version(current_web_dir()) and PC_VERSION >= int(web.get("minPc", 0)):
                blob = _http(web["url"])
                if not _sha_ok(blob, web.get("sha256")):
                    raise ValueError("fichier corrompu")
                tmp, dst = os.path.join(DATA_DIR, "web_new"), os.path.join(DATA_DIR, "web")
                import shutil
                shutil.rmtree(tmp, ignore_errors=True)
                with zipfile.ZipFile(io.BytesIO(blob)) as z:
                    for name in z.namelist():
                        if ".." in name or name.startswith("/"):
                            raise ValueError("archive invalide")
                    z.extractall(tmp)
                shutil.rmtree(dst, ignore_errors=True)
                os.replace(tmp, dst)
                self._emit({"type": "web", "status": "ready", "version": web.get("version"), "notes": notes})
            elif manual:
                self._emit({"type": "none"})
        except Exception as e:
            if manual:
                self._emit({"type": "error", "message": str(e)})
        finally:
            Api._checking = False

    def restart(self):
        """Relance Alif pour appliquer la mise à jour."""
        args = [sys.executable] if FROZEN else [sys.executable, os.path.join(base_dir(), "alif.py")]
        subprocess.Popen(args, cwd=base_dir())
        webview.windows[0].destroy()
        return True

    def load(self):
        try:
            with open(PROGRESS, "r", encoding="utf-8") as f:
                return f.read()
        except OSError:
            return None

    def save(self, data):
        with self._lock:
            tmp = PROGRESS + ".tmp"
            with open(tmp, "w", encoding="utf-8") as f:
                f.write(data)
            os.replace(tmp, PROGRESS)
        return True

    def speak(self, text, rate=0.85):
        """Renvoie le MP3 en base64, ou None (l'appli utilise alors la voix de Windows)."""
        try:
            path = _generate(text, rate)
            if not path:
                return None
            with open(path, "rb") as f:
                return base64.b64encode(f.read()).decode("ascii")
        except Exception:
            return None

    def prefetch(self, texts, rate=0.85):
        """Prépare à l'avance les sons d'une leçon (en arrière-plan)."""
        if edge_tts is None:
            return False

        def work():
            for t in texts:
                try:
                    _generate(t, rate)
                except Exception:
                    pass

        threading.Thread(target=work, daemon=True).start()
        return True

    def toggle_fullscreen(self):
        """Plein écran (touche F11)."""
        try:
            webview.windows[0].toggle_fullscreen()
            return True
        except Exception:
            return False

    def voice_info(self):
        if edge_tts is None:
            return "Voix de Windows (installe « edge-tts » pour une meilleure voix arabe)."
        n = len([f for f in os.listdir(AUDIO_DIR) if f.endswith(".mp3")]) if os.path.isdir(AUDIO_DIR) else 0
        return (f"Voix arabe Microsoft ({VOICE}). Il faut Internet la première fois pour chaque son ; "
                f"ensuite ils sont gardés sur le PC ({n} sons enregistrés).")


def main():
    os.makedirs(AUDIO_DIR, exist_ok=True)
    index = os.path.join(current_web_dir(), "index.html")
    api = Api()
    webview.create_window(APP_TITLE, url=index, js_api=api, width=1280, height=820,
                          min_size=(800, 560), background_color="#0E3F3B")

    def background():
        time.sleep(4)
        api.check_update(False)          # au démarrage
        while True:                      # puis toutes les 6 heures si Alif reste ouverte
            time.sleep(6 * 3600)
            api.check_update(False)

    webview.start(background, private_mode=False, storage_path=os.path.join(DATA_DIR, "webview"))


if __name__ == "__main__":
    main()
