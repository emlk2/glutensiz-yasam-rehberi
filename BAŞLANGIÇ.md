# 🚀 Glutensiz Yaşam Rehberi - BAŞLANGIX REHBERI

## ✅ Tamamlanan İşler

### Backend ✓
- [x] FastAPI kurulumu
- [x] SQLite veritabanı
- [x] API Endpoint'leri
- [x] OCR Engine (EasyOCR)
- [x] NLP Analyzer (Gluten detection)
- [x] npm bağımlılıkları yüklendi

### Frontend ✓
- [x] React + Vite setup
- [x] Tailwind CSS
- [x] PWA (Service Worker, manifest.json)
- [x] React bileşenleri
- [x] API bağlantısı
- [x] npm install tamamlandı (171 paket)

---

## 🚀 Çalıştırma

### Terminal 1 - Backend API

```bash
cd "c:\Users\emelk\Desktop\glutensiz yaşam rehberi\backend"
venv\Scripts\python.exe -m pip install python-multipart aiofiles --quiet
venv\Scripts\python.exe -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Beklenen çıktı:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
```

### Terminal 2 - Frontend Dev Server

```bash
cd "c:\Users\emelk\Desktop\glutensiz yaşam rehberi\frontend"
npm run dev
```

**Beklenen çıktı:**
```
VITE v5.0.0 ready in XXX ms
➜  Local:   http://localhost:3000/
```

---

## 🌐 URL'ler

| Hizmet | URL |
|--------|-----|
| 🎨 Frontend | http://localhost:3000 |
| 📡 Backend API | http://localhost:8000 |
| 📚 Swagger Docs | http://localhost:8000/docs |
| 🔍 ReDoc | http://localhost:8000/redoc |

---

## 🧪 Test Et

### 1. API Sağlık Kontrolü
```bash
curl http://localhost:8000/health
```

### 2. Barkod Tarama (Test)
```bash
curl -X POST http://localhost:8000/api/v1/scan/barcode \
  -H "Content-Type: application/json" \
  -d '{"barcode": "8696000000001"}'
```

### 3. Metin Analizi (Test)
```bash
curl "http://localhost:8000/api/v1/analyze/text?text=Buğday%20unu"
```

### 4. Frontend
Browser'da aç: http://localhost:3000
- Barkod Tara → 8696000000001 gir
- İçindekiler → Fotoğraf yükle (opsiyonel)
- Geçmiş → Tarama geçmişini göster

---

## 📁 Proje Yapısı

```
glutensiz yaşam rehberi/
├── backend/
│   ├── main.py                    ← FastAPI uygulaması
│   ├── db/
│   │   ├── gluten_db.db           ← SQLite DB
│   │   └── database.py            ← DB işlemleri
│   ├── services/
│   │   ├── ocr_engine.py          ← OCR
│   │   └── nlp_analyzer.py        ← NLP
│   ├── routes/
│   │   ├── barcode.py
│   │   ├── ingredients.py
│   │   └── products.py
│   ├── venv/                      ← Virtual environment
│   ├── requirements.txt
│   └── start-api.py               ← Backend starter
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   ├── BarcodeScanner.jsx
│   │   │   ├── ImageUploader.jsx
│   │   │   └── ResultCard.jsx
│   │   └── services/
│   │       └── api.js
│   ├── public/
│   │   ├── manifest.json          ← PWA manifest
│   │   └── service-worker.js
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── glutensizyasamrehberi.md       ← Proje dokumentasyonu
├── setup-and-run.py               ← Setup script
└── run-full-stack.py              ← Full stack starter
```

---

## 🎯 Sonraki Adımlar

- [ ] 📊 Veri Scraping (colyak.org.tr'den ürünleri çek)
- [ ] 🔐 Admin Paneli (Ürün yönetimi)
- [ ] 🗣️ Multi-language support
- [ ] 📱 Mobile App (React Native)
- [ ] 🌍 Deployment (Render + Vercel)

---

## ⚠️ Troubleshooting

### API Connect hatası
**Problem:** Frontend API'ye bağlanamıyor
**Çözüm:** 
- Backend çalışıyor mu kontrol et: `http://localhost:8000/health`
- CORS ayarlarını kontrol et (config.py)

### npm install hatası
**Problem:** npm install çalışmıyor
**Çözüm:**
```bash
npm install --legacy-peer-deps --force
```

### Port zaten kullanımda
**Problem:** Port 8000 veya 3000 zaten açık
**Çözüm:**
```bash
# Kullanılan process'i bulun ve kapatın
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

---

## 📝 Lisans

MIT

---

**Hazırlandı:** 19 Ocak 2026  
**Durum:** ✅ Hazır Kullanım
