@echo off
chcp 65001 >nul
reg delete "HKCU\Software\Classes\amaneplay" /f >nul 2>&1
echo [OK] Unregistered amaneplay:// protocol from HKCU.
