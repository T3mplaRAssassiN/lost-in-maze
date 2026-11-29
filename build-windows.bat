@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ========================================
echo   ساخت نسخه ویندوزی هزارتو (Beta)
echo ========================================
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js نصب نیست. ابتدا نسخه LTS را از https://nodejs.org نصب کنید.
  pause
  exit /b 1
)
echo در حال نصب ابزار بسته‌بندی... (بار اول اینترنت لازم است)
call npm install
if errorlevel 1 goto error
echo در حال ساخت فایل‌های EXE...
call npm run build:win
if errorlevel 1 goto error
echo.
echo تمام شد! فایل‌های EXE در پوشه dist قرار دارند.
start "" "%~dp0dist"
pause
exit /b 0
:error
echo ساخت ناموفق بود. متن خطای بالا را برای پشتیبانی ارسال کنید.
pause
exit /b 1
