#!/usr/bin/env python
"""Frontend dev serverini başlat"""
import subprocess
import os
import sys

# Doğru path
frontend_path = r"c:\Users\emelk\Desktop\glutensiz yaşam rehberi\frontend"

if not os.path.exists(frontend_path):
    print(f"❌ Path bulunamadı: {frontend_path}")
    sys.exit(1)

print(f"📂 Dizin: {frontend_path}")
print(f"🚀 Frontend dev server başlatılıyor...")
print(f"ℹ️  http://localhost:3000 adresinde açılacak")
print("-" * 60)

os.chdir(frontend_path)
result = subprocess.run([sys.executable, "-m", "pip", "install", "-q", "wheel"] if sys.platform == "win32" else ["npm", "run", "dev"])

# Windows'ta npm dosyasını doğru çağır
if sys.platform == "win32":
    npm_cmd = "npm.cmd"
else:
    npm_cmd = "npm"

try:
    subprocess.run([npm_cmd, "run", "dev"], check=False)
except Exception as e:
    print(f"❌ Hata: {e}")
    print("\nAlternatif: Vite'ı doğrudan çalıştır")
    subprocess.run([npm_cmd, "exec", "vite"], check=False)
