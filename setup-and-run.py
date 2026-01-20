#!/usr/bin/env python3
"""
Frontend & Backend Setup ve Run Script
"""
import subprocess
import os
import sys
from pathlib import Path

# Proje kök dizini
PROJECT_ROOT = Path(__file__).parent

def run_command(cmd, cwd=None, shell=True):
    """Komutu çalıştır"""
    try:
        result = subprocess.run(cmd, cwd=cwd, shell=shell, capture_output=False, text=True)
        return result.returncode == 0
    except Exception as e:
        print(f"❌ Hata: {e}")
        return False

def setup_and_run():
    """Frontend & Backend'i setup et ve çalıştır"""
    
    print("=" * 60)
    print("🚀 GLUTENSIZ YAŞAM REHBERİ - FULL SETUP")
    print("=" * 60)
    
    # Backend kontrol
    print("\n1️⃣  Backend Kontrolü...")
    backend_dir = PROJECT_ROOT / "backend"
    
    if not (backend_dir / "db" / "gluten_db.db").exists():
        print("   ⚠️  Veritabanı bulunamadı. Oluşturuluyor...")
        if not run_command(
            f'python quick_setup.py',
            cwd=backend_dir
        ):
            print("   ❌ Backend setup başarısız")
            return False
    
    # Frontend bağımlılıkları
    print("\n2️⃣  Frontend Bağımlılıkları Yükleniyor...")
    frontend_dir = PROJECT_ROOT / "frontend"
    
    print("   npm install başlatılıyor... (bu birkaç dakika alabilir)")
    if not run_command("npm install --legacy-peer-deps", cwd=frontend_dir):
        print("   ⚠️  npm install sorun oldu ama devam ediyoruz...")
    
    print("\n" + "=" * 60)
    print("✅ SETUP TAMAMLANDI!")
    print("=" * 60)
    
    print("\n📌 Sonraki Adımlar:\n")
    
    print("1️⃣  Backend API'yi başlat (Terminal 1):")
    print(f"   cd \"{backend_dir}\"")
    print("   venv\\Scripts\\python.exe -m uvicorn main:app --reload --port 8000\n")
    
    print("2️⃣  Frontend'i başlat (Terminal 2):")
    print(f"   cd \"{frontend_dir}\"")
    print("   npm run dev\n")
    
    print("3️⃣  Browser'da aç:")
    print("   🌐 Frontend: http://localhost:3000")
    print("   📚 API Docs: http://localhost:8000/docs\n")
    
    print("=" * 60)

if __name__ == "__main__":
    setup_and_run()
