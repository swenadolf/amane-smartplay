@echo off
chcp 65001 >nul
set "LAUNCHER=%~dp0launch_player.vbs"
reg add "HKCU\Software\Classes\amaneplay" /ve /d "URL:Amane External Player" /f >nul
reg add "HKCU\Software\Classes\amaneplay" /v "URL Protocol" /d "" /f >nul
reg add "HKCU\Software\Classes\amaneplay\shell\open\command" /ve /d "wscript.exe //B //NoLogo \"%LAUNCHER%\" \"%%1\"" /f >nul
echo [OK] Registered silent amaneplay:// protocol in HKCU (wscript.exe, zero console flash).
echo      Launcher: %LAUNCHER%
