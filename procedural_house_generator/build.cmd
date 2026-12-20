@echo off
cd /d "%~dp0"
call node_modules\.bin\esbuild.cmd src/app.js --bundle --minify --legal-comments=external --outfile=gable.js
