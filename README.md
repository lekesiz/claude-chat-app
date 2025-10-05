# Claude Chat App

ChatGPT benzeri bir arayüz ile Claude AI API kullanarak sohbet edebileceğiniz lokal web uygulaması.

## 🚀 Özellikler

- 💬 Gerçek zamanlı sohbet arayüzü
- 🎨 Modern ve kullanıcı dostu tasarım
- 📝 Markdown desteği
- 🔧 Kod vurgulama (syntax highlighting)
- 🤖 Claude 3 model seçimi (Opus, Sonnet, Haiku)
- 💾 Oturum yönetimi
- ⚡ Hızlı ve responsive

## 📋 Gereksinimler

- Node.js (v16 veya üzeri)
- Anthropic API anahtarı

## 🛠️ Kurulum

1. **Projeyi klonlayın veya indirin**

2. **Bağımlılıkları yükleyin:**
```bash
cd claude-chat-app
npm install
```

3. **API anahtarınızı yapılandırın:**

`.env` dosyasını açın ve Anthropic API anahtarınızı ekleyin:
```
ANTHROPIC_API_KEY=your-actual-api-key-here
```

API anahtarı almak için: https://console.anthropic.com/

## 🚀 Başlatma

Uygulamayı başlatmak için:

```bash
npm start
```

Tarayıcınızda http://localhost:3000 adresini açın.

## 💡 Kullanım

1. Mesaj kutusuna sorunuzu yazın
2. Enter tuşuna basın veya gönder butonuna tıklayın
3. Claude'un yanıtını bekleyin
4. Yeni sohbet için "+ Yeni Sohbet" butonunu kullanın

### Klavye Kısayolları
- `Enter`: Mesaj gönder
- `Shift + Enter`: Yeni satır

## 🔧 Yapılandırma

`.env` dosyasında ayarlayabileceğiniz parametreler:

- `ANTHROPIC_API_KEY`: Claude API anahtarınız
- `PORT`: Sunucu portu (varsayılan: 3000)
- `RATE_LIMIT_WINDOW_MS`: Rate limit penceresi (ms)
- `RATE_LIMIT_MAX_REQUESTS`: Maksimum istek sayısı

## 📁 Proje Yapısı

```
claude-chat-app/
├── public/            # Frontend dosyaları
│   ├── index.html    # Ana HTML dosyası
│   ├── styles.css    # Stiller
│   └── app.js        # Frontend JavaScript
├── server.js         # Express sunucu
├── package.json      # Proje bağımlılıkları
├── .env             # Çevre değişkenleri
└── README.md        # Bu dosya
```

## 🐛 Sorun Giderme

**API anahtarı hatası:** `.env` dosyasında API anahtarının doğru girildiğinden emin olun

**Port kullanımda hatası:** Başka bir port kullanmak için `.env` dosyasında PORT değerini değiştirin

**Rate limit hatası:** Çok fazla istek gönderiyorsanız, `.env` dosyasında rate limit ayarlarını güncelleyin

## 📄 Lisans

MIT

## 🤝 Katkıda Bulunma

Pull request'ler kabul edilir. Büyük değişiklikler için önce bir issue açın.

---

Mikail Lekesiz tarafından ❤️ ile yapıldı.