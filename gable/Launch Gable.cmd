@echo off
if not exist "%~dp0index.html" (
    echo Gable could not find index.html. Extract the entire ZIP and keep the launcher beside index.html.
    pause
    exit /b 1
)
if exist "%~dp0..\shared\load-extensions.cmd" (
    call "%~dp0..\shared\load-extensions.cmd"
    if errorlevel 1 (
        echo Extension build failed. Check the error above.
        pause
        exit /b 1
    )
)
start "" "%~dp0index.html"
