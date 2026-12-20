@echo off
chcp 65001 >nul
title Alif
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (
  echo Python n'est pas installe.
  echo Installe Python 3.12 depuis https://www.python.org/downloads/
  echo IMPORTANT : coche la case "Add python.exe to PATH" pendant l'installation.
  pause
  exit /b
)
if not exist ".venv\Scripts\pythonw.exe" (
  echo Premiere installation, patiente une minute...
  python -m venv .venv
  ".venv\Scripts\python.exe" -m pip install --upgrade pip >nul
  ".venv\Scripts\python.exe" -m pip install -r requirements.txt
  if errorlevel 1 ( echo Erreur pendant l'installation. & pause & exit /b )
)
start "" ".venv\Scripts\pythonw.exe" alif.py
