@echo off
cd /d "%~dp0divine-connect-main"
npm.cmd run dev -- --host 0.0.0.0 >> ..\frontend.cmd.log 2>&1
