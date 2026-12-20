@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
  echo Lance d'abord Lancer_Alif.bat une fois.
  pause
  exit /b
)
".venv\Scripts\python.exe" -m pip install pyinstaller
".venv\Scripts\python.exe" -m PyInstaller --noconfirm --windowed --name Alif --icon alif.ico --add-data "web;web" alif.py
echo.
echo C'est fait ! L'appli est dans le dossier dist\Alif\ : double-clique sur Alif.exe
echo (tu peux faire un clic droit sur Alif.exe ^> Envoyer vers ^> Bureau pour creer un raccourci)
pause
