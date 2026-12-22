@echo off
if exist "%~dp0..\shared\load-extensions.cmd" (
    call "%~dp0..\shared\load-extensions.cmd"
    if errorlevel 1 (
        echo Extension build failed. Check the error above.
        pause
        exit /b 1
    )
)
start "" "%~dp0index.html"
