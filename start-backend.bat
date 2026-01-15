@echo off
echo ========================================
echo Starting Product Management Backend
echo ========================================
echo.
cd "%~dp0backend"
call mvn spring-boot:run
pause
