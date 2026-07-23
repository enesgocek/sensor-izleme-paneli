#!/bin/bash

# Script klasör yolunu dinamik olarak tespit et
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
cd "$SCRIPT_DIR"

echo "🚀 Endüstriyel Kestirimci Bakım & Risk Analiz Sistemi Başlatılıyor..."

# CTRL+C yapıldığında tüm arka plan işlemlerini otomatik kapatma kuralı
cleanup() {
    echo -e "\n🛑 Sistem kapatılıyor... Tüm arka plan servisleri durduruluyor."
    kill $(jobs -p) 2>/dev/null
    exit 0
}
trap cleanup INT TERM EXIT

# 1. Otomatik Kurulum Kontrolleri (Zero-Config Setup)
echo "🔍 1/5 Kurulum ve bağımlılık kontrolleri yapılıyor..."

# Python Sanal Ortam (venv) Kontrolü ve Kurulumu
if [ ! -d "venv" ]; then
    echo "📦 Python sanal ortamı (venv) bulunamadı. Oluşturuluyor..."
    python3 -m venv venv
    source venv/bin/activate
    echo "📥 Python paketleri yükleniyor (requirements.txt)..."
    pip install --upgrade pip
    pip install -r requirements.txt
else
    source venv/bin/activate
fi

# Frontend node_modules Kontrolü ve Kurulumu
if [ ! -d "frontend/node_modules" ]; then
    echo "📦 Frontend bağımlılıkları (node_modules) bulunamadı. Yükleniyor..."
    (cd frontend && npm install)
fi

# 2. Veritabanı Servislerini Ayağa Kaldırma (Docker)
echo "🐳 2/5 Veritabanları (Kafka, Zookeeper, Cassandra) ayağa kaldırılıyor..."
docker compose up -d

echo "⏳ Veritabanı servislerinin hazır olması için 10 saniye bekleniyor..."
sleep 10

# 3. Sensör Simülatörü Başlatma
echo "📡 3/5 Sensör Veri Üreticisi (Simülatör - 100 Makine) başlatılıyor..."
python simulator.py &

# 4. Spark Analiz Motoru & FastAPI Başlatma
echo "🧠 4/5 Spark Analiz Motoru & FastAPI Veri Servisi başlatılıyor..."
export JAVA_HOME=${JAVA_HOME:-/usr/lib/jvm/java-17-openjdk-amd64}
python spark_processor.py &
uvicorn api:app --reload --port 8000 &

# 5. Frontend (React Dashboard) Başlatma
echo "📊 5/5 Patron Ekranı (React Frontend) başlatılıyor..."
(cd frontend && npm run dev) &

# Servislerin oturması için kısa bekleme
sleep 4

FRONTEND_URL="http://localhost:5173"

echo "------------------------------------------------------------------"
echo "✅ TÜM SİSTEM BAŞARIYLA BAŞLATILDI VE CANLI AKIŞTA!"
echo "👉 Yönetici Kontrol Paneli: $FRONTEND_URL"
echo "👉 Canlı API Servis Adresi: http://localhost:8000/api/canli-veri"
echo "👉 Sistem Sağlık Durumu:   http://localhost:8000/health"
echo "------------------------------------------------------------------"
echo "💡 Tarayıcı otomatik açılıyor... Çıkış yapmak için CTRL + C basın."

# Tarayıcıyı otomatik aç
if command -v xdg-open > /dev/null; then
    xdg-open "$FRONTEND_URL" 2>/dev/null &
elif command -v open > /dev/null; then
    open "$FRONTEND_URL" 2>/dev/null &
elif command -v python3 > /dev/null; then
    python3 -m webbrowser "$FRONTEND_URL" 2>/dev/null &
fi

# Scriptin açık kalması için bekle
wait