@echo off
if not exist "%~dp0index.html" (
    echo Extract Map Maker before launching it.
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
