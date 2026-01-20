# Glutensiz Yaşam Rehberi - PWA Projesi

Çölyak hastaları ve gluten hassasiyeti olan bireyler için market ürünlerinin gluten durumunu **barkod tarama** veya **içerik analizi** yoluyla anlık olarak tespit eden AI tabanlı bir web uygulamasıdır.

## 📋 İçindekiler
1. [Hedef & Amaç](#hedef--amaç)
2. [Temel Özellikler](#temel-özellikler)
3. [Fonksiyonel Gereksinimler](#fonksiyonel-gereksinimler)
4. [Teknik Mimari](#teknik-mimari)
5. [Veri Tabanı Tasarımı](#veri-tabanı-tasarımı)
6. [API Dokümantasyonu](#api-dokümantasyonu)
7. [Dosya Yapısı](#dosya-yapısı)
8. [Veri Kaynakları](#veri-kaynakları)
9. [Risk Analiz Sistemi](#risk-analiz-sistemi)
10. [Yasal Sorumluluk](#yasal-sorumluluk)

---

## 🎯 Hedef & Amaç

**Hedef Kitle:** Çölyak hastaları ve gluten hassasiyeti olan bireyler  
**Ana Amaç:** Market ürünlerinin gluten durumunu barkod veya kamera ile anlık tespit etmek  
**Erişim:** Web tabanlı PWA (Kurulum gerektirmez, offline desteği yok)

---

## 🚀 Temel Özellikler

### 1. **Barkod Tarama & Sorgu**
- Cihaz kamerası ile ürün barkodunu okuma
- Yerel SQLite veri tabanında hızlı arama
- Veri tabanında bulunması durumunda saniyeler içinde sonuç döndürme
- Veri tabanında bulunmaması durumunda kullanıcıya "Ürün veri tabanında yok" mesajı

### 2. **İçindekiler Analizi (OCR + AI)**
- Ürün paketinin "İçindekiler" kısmının kameraya gösterilmesi
- **EasyOCR** ile metin tanıma
- **Kural Tabanlı Filtreleme** ile gluten içeren maddeleri tespit
- **Hugging Face DistilBERT** ile bağlamsal sınıflandırma
- Yapay zeka destekli çapraz bulaş riski analizi

### 3. **Risk Kategorizasyonu**
- 🟢 **Güvenli (Yeşil):** Sertifikalı glutensiz veya temiz içerik
- 🟡 **Riskli (Sarı):** Çapraz bulaş ihtimali, eser miktarlar, belirsiz maddeler
- 🔴 **Tehlikeli (Kırmızı):** Arpa, Buğday, Malt gibi gluten içeren maddeler tespit edildi

### 4. **PWA Desteği**
- Tarayıcıdan açılabilir (Chrome, Firefox, Safari)
- "Ana ekrana ekle" özelliği ile yerel uygulama gibi davranış
- Responsive tasarım (mobil, tablet, desktop)
- Manifest.json ve Service Worker ile PWA uyumluluğu

### 5. **Yasal Koruma**
- Sayfanın başında küçük bir feragatname alanı
- "Verdiğimiz yanıtlar danışmanlık amaçlıdır, kesin sonuç için lütfen resmi kaynaklara başvurun"
- Uygulamanın hatalı bilgi verebileceğine dair uyarı

---

## ✅ Fonksiyonel Gereksinimler

### FR-1: Barkod Tarama Fonksiyonu
```
Kullanıcı → Kamera Arayüzü → Barkod Okut → API (barcode_scan endpoint)
  → Veritabanında Ara
    → Bulundu: Ürün Bilgileri + Risk Seviyesi Döndür
    → Bulunamadı: "Ürün DB'de Yok, İçindekiler Tarayın" mesajı
```

### FR-2: İçindekiler OCR & Analizi
```
Kullanıcı → Kamera Arayüzü → İçindekiler Fotoğrafı → API (analyze_ingredients endpoint)
  → EasyOCR Metin Çıkarma
    → NLP Analiz (Kural + Model)
      → Risk Seviyesi Hesaplama
        → Sonuç Döndür (Güvenli/Riskli/Tehlikeli)
```

### FR-3: Veri Tabanı Yönetimi
- Düzenli olarak colyak.org.tr, colyakankara.org.tr, wefood.com.tr, esev.org.tr'den veri güncelleme
- Manuel ekleme/silme/güncelleme arayüzü (admin paneli)
- Ürün bilgileri: İsim, Barkod, Durum (Güvenli/Riskli/Tehlikeli), Açıklama

### FR-4: Geçmiş & Favoriler
- Tarama yapılan ürünlerin geçmişi (localStorage'de tutulacak)
- Sık kullanılan ürünleri favoriye alma

### FR-5: Arama Fonksiyonu
- Ürün adı veya barkod ile manuel arama

---

## 🏗️ Teknik Mimari

### Backend Stack
- **Runtime:** Python 3.10+
- **Framework:** FastAPI (Async support)
- **OCR:** EasyOCR
- **NLP:** Hugging Face Transformers (DistilBERT)
- **Veri Tabanı:** SQLite
- **Barkod API:** Open Food Facts API + EAN Search API
- **Deployment:** Render veya Railway

### Frontend Stack
- **Framework:** React.js 18+
- **Styling:** Tailwind CSS
- **Kamera:** react-qr-barcode-scanner / react-camera-pro
- **State Management:** Zustand veya Context API
- **PWA:** workbox, manifest.json
- **API Client:** Axios
- **Hosting:** Vercel veya Netlify

### Veri Kaynakları
1. **colyak.org.tr** - Türk Çölyak Derneği
2. **colyakankara.org.tr** - Ankara Çölyak Derneği
3. **wefood.com.tr** - Türk gıda veri tabanı
4. **esev.org.tr** - Eczacıbaşı Sağlık ve Eğitim Vakfı

---

## 🗄️ Veri Tabanı Tasarımı

### Tablo: products (Ürünler)
```sql
CREATE TABLE products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    barcode TEXT UNIQUE NOT NULL,
    product_name TEXT NOT NULL,
    brand TEXT,
    risk_level TEXT CHECK(risk_level IN ('safe', 'risky', 'dangerous')),
    contains_gluten BOOLEAN,
    contains_cross_contamination RISK BOOLEAN,
    ingredients_text TEXT,
    certified_gluten_free BOOLEAN,
    source TEXT,  -- Kaynağı belirt (colyak.org.tr, wefood.com.tr vb.)
    added_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tablo: flagged_ingredients (Gluten Tetikleyicileri)
```sql
CREATE TABLE flagged_ingredients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ingredient TEXT UNIQUE NOT NULL,
    risk_level TEXT CHECK(risk_level IN ('dangerous', 'risky', 'safe')),
    category TEXT,  -- Örn: "Tahıl", "Kraker", "Bağlayıcı"
    description TEXT
);
-- Örnek veriler:
-- ('Buğday', 'dangerous', 'Tahıl', '100% Gluten içerir')
-- ('Arpa', 'dangerous', 'Tahıl', '100% Gluten içerir')
-- ('Malt', 'dangerous', 'Tahıl', 'Arpa'dan türetilir')
-- ('Çapraz Üretim', 'risky', 'Prosess', 'Çapraz bulaşma ihtimali')
```

### Tablo: scan_history (Tarama Geçmişi - localStorage'de)
```json
{
    "scan_id": "uuid",
    "user_id": "anonymous",
    "barcode": "8696000000000",
    "product_name": "Glutensiz Ekmek",
    "risk_level": "safe",
    "timestamp": "2026-01-19T14:30:00Z"
}
```

---

## 🔌 API Dokümantasyonu

### Endpoint-1: Barkod Tarama
```
POST /api/v1/scan/barcode

Request:
{
    "barcode": "8696000000000"
}

Response (Başarılı):
{
    "status": "success",
    "product": {
        "id": 1,
        "barcode": "8696000000000",
        "product_name": "Glutensiz Ekmek",
        "brand": "ABC Marka",
        "risk_level": "safe",
        "contains_gluten": false,
        "certified_gluten_free": true,
        "source": "colyak.org.tr"
    }
}

Response (Başarısız - Ürün Bulunamadı):
{
    "status": "not_found",
    "message": "Ürün veri tabanında bulunamadı. Lütfen içindekiler analizi için fotoğraf çekiniz.",
    "suggestion": "ingredients_analysis"
}
```

### Endpoint-2: İçindekiler Analizi
```
POST /api/v1/analyze/ingredients

Request (FormData):
{
    "image": <binary_image_file>
}

Response:
{
    "status": "success",
    "extracted_text": "Buğday unu, su, tuz, şeker...",
    "analysis": {
        "detected_ingredients": [
            {"ingredient": "Buğday unu", "risk_level": "dangerous"},
            {"ingredient": "Tuz", "risk_level": "safe"}
        ],
        "overall_risk_level": "dangerous",
        "gluten_found": true,
        "cross_contamination_risk": false,
        "explanation": "Ürün buğday unu içerdiği için gluten içermektedir."
    }
}
```

### Endpoint-3: Ürün Arama
```
GET /api/v1/products/search?q=ekmek&limit=10

Response:
{
    "status": "success",
    "results": [
        {
            "id": 1,
            "product_name": "Glutensiz Ekmek",
            "risk_level": "safe",
            "brand": "ABC"
        },
        {
            "id": 2,
            "product_name": "Sade Ekmek",
            "risk_level": "dangerous",
            "brand": "XYZ"
        }
    ]
}
```

### Endpoint-4: Admin - Ürün Ekle
```
POST /api/v1/admin/products/create

Request:
{
    "barcode": "8696000000000",
    "product_name": "Glutensiz Ekmek",
    "brand": "ABC Marka",
    "risk_level": "safe",
    "contains_gluten": false,
    "certified_gluten_free": true,
    "source": "colyak.org.tr"
}

Response:
{
    "status": "success",
    "product_id": 1,
    "message": "Ürün başarıyla eklendi"
}
```

---

## 📂 Dosya Yapısı

```
glutensiz-yasam-rehberi/
│
├── backend/
│   ├── main.py                 # FastAPI ana dosyası
│   ├── config.py               # Konfigürasyon (DB bağlantısı, API keys vb.)
│   ├── database.py             # SQLite bağlantı ve sorguları
│   ├── models.py               # Pydantic modelleri (request/response)
│   │
│   ├── routes/
│   │   ├── barcode.py          # Barkod tarama endpoint'leri
│   │   ├── ingredients.py      # İçindekiler analizi endpoint'leri
│   │   ├── products.py         # Ürün arama endpoint'leri
│   │   └── admin.py            # Admin endpoint'leri
│   │
│   ├── services/
│   │   ├── ocr_engine.py       # EasyOCR metin tanıma
│   │   ├── nlp_analyzer.py     # NLP analiz ve risk hesaplama
│   │   ├── barcode_service.py  # Open Food Facts API entegrasyonu
│   │   └── data_ingestion.py   # Veri kaynağından veri çekme
│   │
│   ├── utils/
│   │   ├── logger.py           # Logging yapılandırması
│   │   ├── validators.py       # Input validasyon
│   │   └── helpers.py          # Yardımcı fonksiyonlar
│   │
│   ├── db/
│   │   ├── gluten_db.db        # SQLite veri tabanı
│   │   └── init_db.py          # Veri tabanı initialization
│   │
│   ├── requirements.txt        # Python bağımlılıkları
│   ├── .env.example            # Ortam değişkenleri örneği
│   └── README.md               # Backend dokümantasyonu
│
├── frontend/
│   ├── public/
│   │   ├── manifest.json       # PWA manifest
│   │   ├── serviceworker.js    # Service Worker (offline)
│   │   ├── icon-192.png        # PWA icon
│   │   └── icon-512.png
│   │
│   ├── src/
│   │   ├── index.js
│   │   ├── App.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── ScanPage.jsx
│   │   │   ├── AnalysisPage.jsx
│   │   │   ├── SearchPage.jsx
│   │   │   └── HistoryPage.jsx
│   │   │
│   │   ├── components/
│   │   │   ├── BarcodeScanner.jsx
│   │   │   ├── CameraCapture.jsx
│   │   │   ├── ResultCard.jsx
│   │   │   ├── RiskBadge.jsx
│   │   │   └── Header.jsx
│   │   │
│   │   ├── hooks/
│   │   │   ├── useBarcodeScanner.js
│   │   │   ├── useCamera.js
│   │   │   └── useLocalStorage.js
│   │   │
│   │   ├── services/
│   │   │   ├── api.js          # API çağrıları (Axios)
│   │   │   └── localStorage.js # Tarama geçmişi
│   │   │
│   │   ├── styles/
│   │   │   └── tailwind.config.js
│   │   │
│   │   └── utils/
│   │       ├── riskColors.js   # Risk seviyesi renkleri
│   │       └── helpers.js
│   │
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── docs/
│   ├── API.md                  # API dokümantasyonu
│   ├── ARCHITECTURE.md         # Mimari tasarım
│   ├── DATA_SOURCES.md         # Veri kaynakları
│   └── DEPLOYMENT.md           # Deployment rehberi
│
├── .gitignore
├── LICENSE
└── README.md                   # Ana proje dokümantasyonu
```

---

## 📊 Veri Kaynakları

### 1. Colyak.org.tr (Türk Çölyak Derneği)
- **Scraping:** Onaylı glutensiz ürünler listesi
- **Güncelleme:** Aylık
- **Açık Alan:** Kurumsal ürün listesi

### 2. Colyakankara.org.tr (Ankara Çölyak Derneği)
- **Scraping:** Bölgesel ürün rehberi
- **Güncelleme:** Aylık

### 3. Wefood.com.tr (Türk Gıda Veri Tabanı)
- **API/Scraping:** Ürün içerik bilgileri
- **Güncelleme:** Gerçek zamanlı

### 4. Esev.org.tr (Eczacıbaşı Vakfı)
- **Kaynağı:** Sağlık ve beslenme tavsiyeleri
- **Güncelleme:** Aylık

**Veri Çekme Yöntemi:**
```python
# backend/services/data_ingestion.py
# Web scraping (BeautifulSoup) + API entegrasyonu
# Çakışan veriler hakkında güncelleme yapılacak
# Kontradiksiyon durumunda manuel review kuyruğuna alınacak
```

---

## 🎨 Risk Analiz Sistemi

### Risk Seviyeleri Tanımı

#### 🟢 GÜVENLİ (Safe)
- Sertifikalı glutensiz ürünler
- İçerikte gluten tespit edilmemişse ve çapraz bulaş riski yoksa
- Dernek tarafından onaylanmış ürünler

**Kurallar:**
```
IF certified_gluten_free = true
   OR (contains_gluten = false AND cross_contamination_risk = false)
THEN risk_level = "safe"
```

#### 🟡 RİSKLİ (Risky)
- Çapraz bulaş olabilecek ürünler ("Aynı tesiste işlenen" uyarısı var)
- İçeriği belirtilmemiş veya belirsiz maddeler içeren
- "Trace amounts" (eser miktarlar) belirtilen ürünler

**Kurallar:**
```
IF contains_cross_contamination = true
   OR unclear_ingredients = true
   OR trace_gluten_mentioned = true
THEN risk_level = "risky"
```

#### 🔴 TEHLİKELİ (Dangerous)
- Kesin gluten içeren maddeler: Buğday, Arpa, Çavdar, Malt, Gluten
- Gluten içerdiği bilinen ürünler

**Kurallar:**
```
IF any(ingredient in GLUTEN_LIST for ingredient in ingredients)
   OR contains_gluten = true
   OR certified_gluten_free = false AND flagged_ingredients > 0
THEN risk_level = "dangerous"
```

### NLP Analiz Süreci

```python
# 1. Kural Tabanlı Filtreleme
ingredients = extract_ingredients_from_ocr(image)
dangerous_words = check_against_gluten_list(ingredients)

# 2. Bağlamsal Analiz (DistilBERT)
model = load_huggingface_model("distilbert-base-uncased")
for ingredient in ingredients:
    embedding = model.encode(ingredient)
    similarity = calculate_similarity(embedding, gluten_vectors)
    if similarity > 0.8:
        risk_level = "dangerous"

# 3. Çapraz Bulaş Analizi
if "aynı tesiste" in text or "cross contamination" in text:
    risk_level = "risky"

# 4. Sonuç
return {
    "risk_level": risk_level,
    "confidence": confidence_score,
    "reason": explanation
}
```

---

## ⚖️ Yasal Sorumluluk

### Feragatname (Disclaimer)

**Uygulamanın Başında Gösterilecek Uyarı:**

```
⚠️ YASAL UYARI VE FERAGATNAME

Bu uygulama çölyak ve gluten hassasiyeti olan bireylere danışmanlık amaçlı 
bilgi sunmaktadır. Verilen yanıtlar bilimsel veriler ve dernek kaynaklarına 
dayanmakla birlikte, %100 doğru olmayabilir.

❌ BU UYGULAMA:
- Tıbbi tavsiye vermiyor
- Resmi sertifikasyon yerine geçemiyor
- Ürün hakkında kesin karar vermiyor

✅ YAPMANIZ GEREKENLER:
- Ürün ambalajını kontrol edin
- Şüpheli durumlarda ürün üreticisine başvurun
- Önemli ürünler için dernek rehberine bakın

Geliştiriciler bu uygulama kullanımından kaynaklanan 
herhangi bir zarar için sorumlu değildir.

[Kabul Et] [Daha Fazla Bilgi]
```

### Veri Politikası

- **Veri Toplama:** Tarama geçmişi sadece browser'da (localStorage)
- **Gizlilik:** Sunucuya hiçbir kişisel veri gönderilmez
- **Anonimlik:** Tüm sorgular anonim olarak işlenir

---

## 🚀 Sonraki Adımlar (Geliştirme Planı)

- [x] Backend proje kurulumu
- [x] FastAPI setup ve konfigürasyon
- [x] SQLite veritabanı ve tablolar
- [x] API endpoint'leri (Barkod, OCR, Ürün arama)
- [x] OCR Engine (EasyOCR entegrasyonu)
- [x] NLP Analyzer (Gluten risk analizi)
- [x] Frontend proje kurulumu
- [x] React + Vite + Tailwind CSS setup
- [x] PWA konfigürasyonu (manifest, service worker)
- [x] React bileşenleri (Barkod Scanner, Image Uploader, Result Card)
- [x] API bağlantısı (Axios)
- [ ] Frontend testleri (Barkod ve OCR API çalışıyor mu?)
- [ ] Veri kaynağı scraping (colyak.org.tr vb.'den ürünler çekmek)
- [ ] Admin paneli (Ürün ekleme/güncelleme)
- [ ] Gelişmiş arama filtreleri
- [ ] Push notifications
- [ ] Multi-language support
- [ ] Deployment (Render backend, Vercel frontend)