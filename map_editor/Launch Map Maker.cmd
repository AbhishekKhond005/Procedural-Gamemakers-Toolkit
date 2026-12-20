@echo off
if not exist "%~dp0index.html" (
    echo Extract Map Maker before launching it.
    pause
    exit /b 1
)
start "" "%~dp0index.html"
