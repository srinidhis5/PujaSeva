@echo off
cd /d "%~dp0"
node server\server.js >> backend.cmd.log 2>&1
