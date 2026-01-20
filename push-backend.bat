@echo off
REM Backend push script

echo.
echo ============================================================
echo 🚀 Glutensiz Yasam Rehberi - Backend GitHub Push
echo ============================================================
echo.

cd /d "c:\Users\emelk\Desktop\glutensiz yasam rehberi\backend"

REM GitHub credentials
set GITHUB_USERNAME=YOUR_USERNAME
set GITHUB_TOKEN=YOUR_PERSONAL_ACCESS_TOKEN
set REPO_URL=https://%GITHUB_USERNAME%:%GITHUB_TOKEN%@github.com/%GITHUB_USERNAME%/glutensiz-yasam-rehberi-backend.git

echo.
echo 📝 GitHub Ayarları:
echo    Username: %GITHUB_USERNAME%
echo    Repository: glutensiz-yasam-rehberi-backend
echo.

REM Git kurulumu
git remote remove origin 2>nul
git remote add origin %REPO_URL%
git branch -M main

REM Push
echo 📤 GitHub'a push ediliyor...
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ✅ BAŞARILI!
    echo GitHub URL: https://github.com/%GITHUB_USERNAME%/glutensiz-yasam-rehberi-backend
) else (
    echo.
    echo ❌ HATA OLDU!
    echo Lütfen aşağıdaki adımları kontrol et:
    echo 1. GitHub kullanıcı adını doğrula
    echo 2. Personal Access Token'ı doğrula
    echo 3. Token'ın push permission'ı var mı?
)

pause
