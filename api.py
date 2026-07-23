import time
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from cassandra.cluster import Cluster

app = FastAPI(
    title="Kestirimci Bakım Canlı Veri Servisi",
    description="24/7 Endüstriyel Sensör Verileri & Risk Analizi API",
    version="2.1.0"
)

# CORS Ayarları (Güvenli Yerel Erişim)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["GET", "OPTIONS"],
    allow_headers=["*"],
)

# Cassandra Bağlantı Yöneticisi
class CassandraManager:
    def __init__(self):
        self.cluster = None
        self.session = None
        self.prepared_stmt = None

    def connect(self, max_attempts=5):
        for attempt in range(1, max_attempts + 1):
            try:
                if self.cluster and not self.cluster.is_shutdown:
                    self.cluster.shutdown()
                
                self.cluster = Cluster(['localhost'], port=9042)
                self.session = self.cluster.connect('endustri_verileri')
                self.prepared_stmt = self.session.prepare(
                    "SELECT * FROM sensor_risk_durumu WHERE machine_id = ? ORDER BY datetime DESC LIMIT 1;"
                )
                print("✅ FastAPI Cassandra bağlantısı ve hazırlanmış sorgu aktif.")
                return True
            except Exception as e:
                print(f"⚠️ FastAPI Cassandra bağlantı denemesi ({attempt}/{max_attempts}) başarısız: {e}")
                time.sleep(2)
        return False

    def get_session(self):
        if not self.session or self.cluster.is_shutdown:
            self.connect()
        return self.session

db_manager = CassandraManager()

@app.on_event("startup")
def startup_event():
    db_manager.connect()

@app.get("/health")
def health_check():
    """24/7 Sistem Sağlık Testi Uç Noktası"""
    try:
        session = db_manager.get_session()
        if session:
            session.execute("SELECT now() FROM system.local;")
            return {"status": "ok", "veritabani": "bagli", "sistem": "24/7 aktif"}
    except Exception as e:
        return {"status": "uyari", "veritabani": f"baglanti hatasi: {str(e)}"}
    return {"status": "hata", "veritabani": "baglanamadi"}

@app.get("/api/canli-veri")
def get_live_data():
    """Fabrikadaki 100 makinenin her biri için en son anlık durumu eşzamanlı (async) sorgular ve döndürür."""
    try:
        session = db_manager.get_session()
        if not session:
            raise HTTPException(status_code=503, detail="Cassandra veritabanına ulaşılamıyor.")

        prepared_stmt = db_manager.prepared_stmt
        if not prepared_stmt:
            prepared_stmt = session.prepare(
                "SELECT * FROM sensor_risk_durumu WHERE machine_id = ? ORDER BY datetime DESC LIMIT 1;"
            )

        # 1-100 arasındaki tüm makineler için async sorguları paralel ateşle
        futures = [(m_id, session.execute_async(prepared_stmt, [m_id])) for m_id in range(1, 101)]

        latest_records = []
        for m_id, future in futures:
            try:
                rows = future.result()
                for r in rows:
                    latest_records.append({
                        "makine_id": r.machine_id,
                        "zaman": r.datetime,
                        "titresim": r.vibration,
                        "basinc": r.pressure,
                        "risk_durumu": r.risk_status
                    })
            except Exception as row_err:
                print(f"Makine #{m_id} async sorgu hatası: {row_err}")

        # Makine numarasına göre sırala
        latest_records.sort(key=lambda x: x["makine_id"])

        return {"veriler": latest_records, "toplam_kayit": len(latest_records)}
    except HTTPException:
        raise
    except Exception as e:
        print(f"⚠️ API Hata: {e}")
        return {"veriler": [], "hata": str(e)}