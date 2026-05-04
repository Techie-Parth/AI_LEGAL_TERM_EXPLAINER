@echo off
cd /d "%~dp0"
echo Starting Backend Server...
start cmd /k "cd server && node server.js"

echo Starting Frontend React App...
start cmd /k "cd client && npm run dev"
