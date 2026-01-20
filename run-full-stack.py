#!/usr/bin/env python3
"""
Terminal Helper - Backend ve Frontend'i ayrı terminal'lerde başlat
"""
import subprocess
import os
from pathlib import Path
import time

PROJECT_ROOT = Path(__file__).parent
BACKEND_DIR = PROJECT_ROOT / "backend"
FRONTEND_DIR = PROJECT_ROOT / "frontend"

print("=" * 70)
print("🚀 GLUTENSIZ YAŞAM REHBERİ - FULL STACK BAŞLAT")
print("=" * 70)

# Backend
print("\n1️⃣  Backend API'yi başlatıyorum...")
print(f"   📍 {BACKEND_DIR}")

backend_cmd = f'''
cd /d "{BACKEND_DIR}"
echo Backend API başlatılıyor...
echo URL: http://localhost:8000
echo Swagger: http://localhost:8000/docs
echo.
venv\\Scripts\\python.exe -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
'''

# Cmd terminal aç
subprocess.Popen(
    ['cmd.exe', '/k', backend_cmd],
    cwd=str(BACKEND_DIR)
)

time.sleep(3)

# Frontend
print("2️⃣  Frontend'i başlatıyorum...")
print(f"   📍 {FRONTEND_DIR}")

frontend_cmd = f'''
cd /d "{FRONTEND_DIR}"
echo Frontend başlatılıyor...
echo URL: http://localhost:3000
echo.
npm run dev
'''

# Cmd terminal aç
subprocess.Popen(
    ['cmd.exe', '/k', frontend_cmd],
    cwd=str(FRONTEND_DIR)
)

print("\n" + "=" * 70)
print("✅ Terminal'ler açıldı!")
print("=" * 70)
print("\n📌 Beklenen çıktılar:\n")
print("Backend Terminal:")
print("  ✓ INFO:     Application startup complete")
print("  ✓ INFO:     Uvicorn running on http://0.0.0.0:8000\n")
print("Frontend Terminal:")
print("  ✓ VITE v5.0.0 ready in XXX ms")
print("  ✓ ➜ Local: http://localhost:3000\n")
print("=" * 70)
print("🌐 Browser'da açın: http://localhost:3000")
print("=" * 70)
