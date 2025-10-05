#!/bin/bash

echo "🔧 Claude Chat App düzeltme scripti..."

# Kill any existing node processes for this app
echo "🛑 Mevcut süreçler temizleniyor..."
pkill -f "node.*claude-chat-app" || true

# Change to app directory
cd /Users/mikail/Desktop/claude-chat-app

# Check Node.js
echo "📦 Node.js versiyonu kontrol ediliyor..."
node --version

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Bağımlılıklar yükleniyor..."
    npm install
fi

# Test the server
echo "🧪 Server test ediliyor..."
node -e "console.log('Node.js çalışıyor!')"

# Start server
echo "🚀 Server başlatılıyor..."
PORT=3139 node server.js