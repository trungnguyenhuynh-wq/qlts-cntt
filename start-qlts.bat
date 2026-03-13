@echo off
echo Dang tat tien trinh cu...
taskkill /F /IM java.exe >nul 2>&1
timeout /t 3 /nobreak >nul

echo Khoi dong Emulator...
start "Emulator" powershell -NoExit -Command "cd D:\qlts-cntt; firebase emulators:start --import=./emulator-data --export-on-exit=./emulator-data"
timeout /t 8 /nobreak >nul

echo Khoi dong App...
start "App" powershell -NoExit -Command "cd D:\qlts-cntt; npm run dev"
timeout /t 3 /nobreak >nul

start http://localhost:5173
exit