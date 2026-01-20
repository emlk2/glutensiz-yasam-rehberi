# 🚀 Glutensiz Yaşam Rehberi - Deployment Rehberi

## ✅ Yapılmış İşler

- ✅ Frontend production build (`dist/` klasörü hazır)
- ✅ Backend ready for deployment
- ✅ Database with 21 real Turkish products
- ✅ CORS configuration
- ✅ Environment files prepared

## 📋 Deployment Checklist

### 1️⃣ GitHub Setup

#### Backend
```bash
cd backend
git init
git add .
git commit -m "Glutensiz Yaşam Rehberi - Backend"
git remote add origin https://github.com/YOUR_USERNAME/glutensiz-api.git
git branch -M main
git push -u origin main
```

#### Frontend
```bash
cd frontend
git init
git add .
git commit -m "Glutensiz Yaşam Rehberi - Frontend"
git remote add origin https://github.com/YOUR_USERNAME/glutensiz-frontend.git
git branch -M main
git push -u origin main
```

---

### 2️⃣ Vercel - Frontend Deploy

1. **Vercel'de Login**
   - https://vercel.com/ aç
   - GitHub ile login yap

2. **Import Project**
   - "Add New" → "Project"
   - "Import Git Repository"
   - Frontend repository'ni seç

3. **Configure**
   - Framework: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Environment Variables**
   - Key: `VITE_API_URL`
   - Value: `https://glutensiz-api.onrender.com` (Render URL'ini koy)

5. **Deploy**
   - "Deploy" butonuna tıkla
   - 2-3 dakika bekle
   - 🎉 URL'i al: `https://your-project.vercel.app`

---

### 3️⃣ Render - Backend Deploy

1. **Render'da Login**
   - https://render.com/ aç
   - GitHub ile login yap

2. **New Web Service**
   - "New +" → "Web Service"
   - Backend repository'ni seç

3. **Configure**
   - **Name:** `glutensiz-api`
   - **Environment:** `Python 3`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn main:app --host 0.0.0.0 --port 8000`
   - **Plan:** Free (yeterli)

4. **Environment Variables**
   ```
   DATABASE_PATH=/var/data/gluten_db.db
   CORS_ORIGINS=https://your-project.vercel.app,http://localhost:3000
   ```

5. **Deploy**
   - "Deploy Web Service" tıkla
   - 3-5 dakika bekle
   - 🎉 URL'i al: `https://glutensiz-api.onrender.com`

---

### 4️⃣ Post-Deployment Setup

#### Vercel'de Environment Variable Güncelle
1. Project Settings → Environment Variables
2. `VITE_API_URL` değerini Render URL'i ile güncelle
3. "Save" ve Redeploy

#### Test Endpoints

```bash
# Health Check
curl https://glutensiz-api.onrender.com/health

# Barkod Tarama
curl -X POST https://glutensiz-api.onrender.com/api/v1/scan/barcode \
  -H "Content-Type: application/json" \
  -d '{"barcode": "8696000000010"}'

# Frontend
# https://your-project.vercel.app
```

---

## 🎯 Canlı URL'ler

Deployment tamamlandıktan sonra:

| Servis | URL |
|--------|-----|
| 🎨 Frontend | `https://your-project.vercel.app` |
| 📡 Backend API | `https://glutensiz-api.onrender.com` |
| 📚 Swagger Docs | `https://glutensiz-api.onrender.com/docs` |
| 🔍 ReDoc | `https://glutensiz-api.onrender.com/redoc` |

---

## 🔧 Troubleshooting

### Build Error: "npm ERR!"
```bash
npm install --legacy-peer-deps
npm run build
```

### Backend Database Error
- Render'da database otomatik oluşturulur
- SQLite dosyası `/var/data/gluten_db.db` adresinde saklanır

### CORS Error
- Render'da CORS_ORIGINS güncelle
- Vercel'de Redeploy yap

### Slow Start (Render Free Plan)
- Render free plan 15 dakika inaktiviteden sonra sleep mode'a giriyor
- İlk request 30 saniye alabilir (normal)

---

## 📱 PWA Kurulumu

### Desktop (Chrome)
1. Frontend URL'ini aç
2. Sağ üst köşe: ⚙️ → "Install app"
3. "Install" tıkla

### Mobile (Android Chrome)
1. Frontend URL'ini aç
2. Alt menü: ⋮ → "Install app"
3. "Install" tıkla

### iOS (Safari)
1. Paylaş → "Home Screen'e Ekle"
2. "Ekle" tıkla

---

## 📊 Monitoring

### Vercel
- Dashboard → Project → Analytics
- Deployments → Logs

### Render
- Dashboard → Web Service
- Logs → Real-time stream
- Metrics → Performance

### Database
- SQLite dosyası: `/var/data/gluten_db.db`
- Backup: Render dashboard'dan download et

---

## 🔐 Security Notes

- ✅ CORS configured for Vercel only
- ✅ Database path secured
- ⚠️ API key management (future)
- ⚠️ Rate limiting (future)
- ⚠️ Authentication (future)

---

## 🚀 Sonraki Adımlar

1. [ ] GitHub'a push et
2. [ ] Vercel deploy
3. [ ] Render deploy
4. [ ] Environment variables güncelle
5. [ ] Canlı URL'leri test et
6. [ ] PWA test et
7. [ ] Database backups ayarla

---

**Created:** 19 Ocak 2026  
**Status:** Ready for Deployment ✅
