#!/usr/bin/env python
"""Frontend production build"""
import subprocess
import os
import sys

frontend_path = r"c:\Users\emelk\Desktop\glutensiz yaşam rehberi\frontend"
os.chdir(frontend_path)

print("🚀 Frontend Production Build Başlıyor...")
print(f"📂 Dizin: {frontend_path}")
print("-" * 60)

# npm run build
result = subprocess.run(["npm.cmd", "run", "build"], capture_output=False)

if result.returncode == 0:
    print("\n" + "=" * 60)
    print("✅ BUILD BAŞARILI!")
    print("=" * 60)
    
    # Dist klasörünü kontrol et
    dist_path = os.path.join(frontend_path, "dist")
    if os.path.exists(dist_path):
        print(f"📦 dist/ klasörü oluşturuldu")
        print(f"📊 Dosya sayısı: {len(os.listdir(dist_path))}")
        
        # index.html kontrol et
        if os.path.exists(os.path.join(dist_path, "index.html")):
            print("✅ index.html hazır - Vercel'e deploy edebilirsin!")
    
    print("\n📝 Sonraki Adımlar:")
    print("1. GitHub'a push et")
    print("2. Vercel'e bağlan: https://vercel.com/import")
    print("3. Repository seç")
    print("4. Deploy'a tıkla")
else:
    print("\n" + "=" * 60)
    print("❌ BUILD BAŞARISIZ")
    print("=" * 60)
    sys.exit(1)
