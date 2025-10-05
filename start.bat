@echo off
echo 🚀 Claude Chat App baslatiliyor...

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Bagimliliklar yukleniyor...
    call npm install
)

REM Check if .env file exists
if not exist ".env" (
    echo ⚠️  .env dosyasi bulunamadi!
    echo 📝 .env.example dosyasindan kopyalaniyor...
    copy .env.example .env
    echo 🔑 Lutfen .env dosyasina Anthropic API anahtarinizi ekleyin!
    echo    Dosyayi acmak icin: notepad .env
    pause
    exit /b 1
)

REM Check if API key is set
findstr "your-api-key-here" .env >nul
if %errorlevel%==0 (
    echo ⚠️  API anahtari henuz ayarlanmamis!
    echo 🔑 Lutfen .env dosyasina gercek API anahtarinizi ekleyin!
    echo    API anahtari almak icin: https://console.anthropic.com/
    pause
    exit /b 1
)

REM Start the server
echo ✅ Her sey hazir! Sunucu baslatiliyor...
call npm start