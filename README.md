# 📝 Melüt'ün To-Do List ve Not Alma Uygulaması

Bu proje, **Melüt** için özel olarak tasarlanmış basit ve modern bir to-do list ve not alma uygulamasıdır. Tamamen **Node.js** ve **Express** ile yapılmıştır.

## ✨ Özellikler

- ✅ **Görev Yönetimi**: Görev ekleme, tamamlama ve silme
- 📓 **Not Alma**: Not oluşturma, düzenleme ve silme  
- 📊 **İlerleme Takibi**: Tamamlanan/toplam görev sayacı
- 🎨 **Modern Tasarım**: Glassmorphism efektleri ve gradient arka plan
- 📱 **Responsive**: Mobil ve masaüstü uyumlu
- 🇹🇷 **Türkçe**: Tamamen Türkçe arayüz
- 👤 **Kişisel**: Melüt adı ve GitHub profili (amhunter1) öne çıkarılmış

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler

- **Node.js** (v14 veya üstü) - [İndir](https://nodejs.org/)
- **npm** (Node.js ile birlikte gelir)

### Adım 1: Node.js Kurulumu

1. [nodejs.org](https://nodejs.org/) adresinden LTS sürümünü indirin
2. İndirilen dosyayı çalıştırıp kurulumu tamamlayın
3. Terminal/komut satırını açıp şu komutla kontrol edin:
   ```bash
   node --version
   npm --version
   ```

### Adım 2: Projeyi İndirin

```bash
# Projeyi bilgisayarınıza indirin veya kopyalayın
# Proje klasörüne gidin
cd todo-app
```

### Adım 3: Bağımlılıkları Yükleyin

```bash
npm install
```

### Adım 4: Uygulamayı Çalıştırın

```bash
npm start
```

veya doğrudan:

```bash
node server.js
```

### Adım 5: Tarayıcıda Açın

Uygulama başlatıldıktan sonra tarayıcınızda şu adresi açın:

```
http://localhost:3000
```

## 📁 Proje Yapısı

```
todo-app/
├── server.js          # Express sunucu dosyası
├── package.json       # Proje bağımlılıkları
├── README.md          # Bu dosya
└── public/            # Statik dosyalar
    ├── index.html     # Ana HTML dosyası
    ├── style.css      # CSS stilleri
    └── script.js      # JavaScript fonksiyonları
```

## 🛠️ Teknik Detaylar

- **Backend**: Node.js + Express
- **Frontend**: Vanilla HTML, CSS, JavaScript
- **Port**: 3000 (değiştirilebilir)
- **Veritabanı**: Yok (veriler tarayıcı belleğinde)

## 🎯 Kullanım

### Görev Yönetimi
1. **Görev Ekleme**: Üst kısımdaki input alanına görevinizi yazın ve ➕ butonuna basın
2. **Görev Tamamlama**: Görevin yanındaki daire butonuna tıklayın
3. **Görev Silme**: Görevin yanındaki 🗑️ butonuna tıklayın

### Not Alma
1. **Not Ekleme**: "➕ Yeni Not" butonuna tıklayın
2. **Başlık ve İçerik**: Başlık ve içerik alanlarını doldurun
3. **Kaydetme**: "💾 Kaydet" butonuna basın
4. **Düzenleme**: Notun yanındaki ✏️ butonuna tıklayın
5. **Silme**: Notun yanındaki 🗑️ butonuna tıklayın

## ⚙️ Özelleştirme

### Port Değiştirme
`server.js` dosyasında PORT değişkenini değiştirin:
```javascript
const PORT = process.env.PORT || 3001; // 3001 olarak değiştirin
```

### Tasarım Değiştirme
`public/style.css` dosyasını düzenleyerek renkleri ve stilleri değiştirebilirsiniz.

## 🔧 Sorun Giderme

### Port Kullanımda Hatası
Eğer 3000 portu kullanımdaysa:
```bash
# Farklı port ile çalıştırın
PORT=3001 node server.js
```

### Bağımlılık Hatası
```bash
# node_modules klasörünü silin ve yeniden yükleyin
rm -rf node_modules
npm install
```

### Tarayıcı Önbellek Sorunu
- Tarayıcıda `Ctrl+F5` (Windows) veya `Cmd+Shift+R` (Mac) ile sayfayı yenileyin

## 📞 İletişim

**Melüt** - GitHub: [@amhunter1](https://github.com/amhunter1)

---

### 💡 İpucu
Bu uygulama verilerinizi tarayıcı belleğinde saklar. Sayfa yenilendiğinde veriler silinir. Kalıcı veri saklamak için veritabanı entegrasyonu eklenebilir.

**Keyifli kullanımlar! 🎉**