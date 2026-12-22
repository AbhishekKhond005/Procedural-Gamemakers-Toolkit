@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $files=@(Get-ChildItem -LiteralPath '../map-maker/maps' -Filter '*.json' -File | Sort-Object Name | ForEach-Object { @{name=$_.Name; data=[Convert]::ToBase64String([IO.File]::ReadAllBytes($_.FullName))} }); [IO.File]::WriteAllText((Join-Path (Get-Location) 'maps.js'), 'window.worldMaps='+(ConvertTo-Json -InputObject $files -Compress)+';')"
if errorlevel 1 (
    echo Could not refresh map list. Use Open map in the viewer.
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
