# Deployment Rehberi

## 🌐 Frontend - Vercel

### Adım 1: GitHub'a Push Et
```bash
cd frontend
git init
git add .
git commit -m "Initial commit - Glutensiz Yaşam Rehberi Frontend"
git remote add origin https://github.com/YOUR_USERNAME/glutensiz-yasam-rehberi-frontend.git
git push -u origin main
```

### Adım 2: Vercel'e Deploy Et
1. https://vercel.com/ aç
2. "Import Project" tıkla
3. GitHub repository seç
4. Framework: `Next.js` seçme, `Vite` olarak bırak
5. Deploy'a tıkla

### Environment Variables (Vercel)
```
VITE_API_URL=https://glutensiz-yasam-rehberi-api.onrender.com
```

---

## 🔧 Backend - Render

### Adım 1: GitHub'a Push Et
```bash
cd backend
git init
git add .
git commit -m "Initial commit - Glutensiz Yaşam Rehberi Backend"
git remote add origin https://github.com/YOUR_USERNAME/glutensiz-yasam-rehberi-backend.git
git push -u origin main
```

### Adım 2: Render'a Deploy Et
1. https://render.com/ aç
2. "New +" tıkla
3. "Web Service" seç
4. GitHub repository seç
5. Ayarlar:
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn main:app --host 0.0.0.0 --port 8000`
   - **Environment:** Python 3.10

### Environment Variables (Render)
```
DATABASE_PATH=/var/data/gluten_db.db
CORS_ORIGINS=https://glutensiz-yasam-rehberi.vercel.app,http://localhost:3000
```

---

## 🔗 URL'ler

Deployment'dan sonra:
- **Frontend:** `https://glutensiz-yasam-rehberi.vercel.app`
- **Backend API:** `https://glutensiz-yasam-rehberi-api.onrender.com`
- **API Docs:** `https://glutensiz-yasam-rehberi-api.onrender.com/docs`

---

## ✅ Checklist

- [ ] Frontend build yapıldı (`npm run build`)
- [ ] dist/ klasörü oluşturuldu
- [ ] GitHub'a push edildi (backend + frontend)
- [ ] Vercel'de deployed
- [ ] Render'da deployed
- [ ] CORS settings yapılandırıldı
- [ ] Canlı URL test edildi

---

## 🐛 Troubleshooting

### Build Error: "Module not found"
```bash
npm install --legacy-peer-deps
npm run build
```

### Backend Deployment Error
```bash
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

### CORS Error
Render'da CORS_ORIGINS güncellenirse Uvicorn restart gerekir.

---

## 📊 Monitoring

- **Vercel:** Dashboard → Analytics
- **Render:** Service → Logs
- **Database:** SQLite backups `db/gluten_db.db`
