@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $files=@(Get-ChildItem -LiteralPath '../map_editor/maps' -Filter '*.json' -File | Sort-Object Name | ForEach-Object { @{name=$_.Name; data=[Convert]::ToBase64String([IO.File]::ReadAllBytes($_.FullName))} }); [IO.File]::WriteAllText((Join-Path (Get-Location) 'maps.js'), 'window.worldMaps='+(ConvertTo-Json -InputObject $files -Compress)+';')"
if errorlevel 1 (
    echo Could not refresh map list. Use Open map in the viewer.
)
start "" "%~dp0index.html"
