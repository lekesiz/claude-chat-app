#!/bin/bash

echo "🚀 Claude Chat App başlatılıyor..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Bağımlılıklar yükleniyor..."
    npm install
fi

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env dosyası bulunamadı!"
    echo "📝 .env.example dosyasından kopyalanıyor..."
    cp .env.example .env
    echo "🔑 Lütfen .env dosyasına Anthropic API anahtarınızı ekleyin!"
    echo "   Dosyayı açmak için: nano .env"
    exit 1
fi

# Check if API key is set
if grep -q "your-api-key-here" .env; then
    echo "⚠️  API anahtarı henüz ayarlanmamış!"
    echo "🔑 Lütfen .env dosyasına gerçek API anahtarınızı ekleyin!"
    echo "   API anahtarı almak için: https://console.anthropic.com/"
    exit 1
fi

# Start the server
echo "✅ Her şey hazır! Sunucu başlatılıyor..."
npm start