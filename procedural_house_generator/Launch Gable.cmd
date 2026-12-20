@echo off
if not exist "%~dp0index.html" (
    echo Gable could not find index.html. Extract the entire ZIP and keep the launcher beside index.html.
    pause
    exit /b 1
)
start "" "%~dp0index.html"
