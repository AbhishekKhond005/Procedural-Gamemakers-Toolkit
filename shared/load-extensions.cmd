@echo off
if exist "%~dp0.extensions-built" goto build
for %%D in (grove gable asset-maker) do (
    if exist "%~dp0..\%%D\extensions\*.js" goto build
    if exist "%~dp0..\%%D\extensions\*.mjs" goto build
)
exit /b 0

:build
where node.exe >nul 2>&1
if errorlevel 1 (
    echo Node.js is required to load dropped extensions. You can still open the last build via index.html.
    exit /b 1
)
node "%~dp0build-tools.mjs" --launch
exit /b %errorlevel%
