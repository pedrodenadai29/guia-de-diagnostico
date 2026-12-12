@echo off
setlocal
cd /d "%~dp0"
title Guia de Diagnostico Industrial - Local
if not exist "index.html" (
  echo O arquivo index.html nao foi encontrado.
  pause
  exit /b 1
)
set "PY_CMD="
where py >nul 2>&1 && set "PY_CMD=py"
if not defined PY_CMD (
  where python >nul 2>&1 && set "PY_CMD=python"
)
if not defined PY_CMD (
  echo Python nao foi encontrado. Instale Python ou abra o projeto em um servidor HTTPS.
  pause
  exit /b 1
)
start "" powershell.exe -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 2; Start-Process 'http://127.0.0.1:8001/'"
%PY_CMD% -m http.server 8001 --bind 127.0.0.1
endlocal
