import csv
import json
import time
import os
import sys
from collections import defaultdict
from kafka import KafkaProducer
from kafka.errors import KafkaError

CSV_FILE = "PdM_telemetry.csv"
KAFKA_TOPIC = "sensor-telemetry"

def create_kafka_producer():
    """Build KafkaProducer with automatic retries and reconnect logic for 24/7 stability."""
    max_attempts = 15
    for attempt in range(1, max_attempts + 1):
        try:
            producer = KafkaProducer(
                bootstrap_servers=['localhost:9092'],
                value_serializer=lambda v: json.dumps(v).encode('utf-8'),
                retries=10,
                retry_backoff_ms=1000,
                reconnect_backoff_ms=1000,
                request_timeout_ms=15000
            )
            print("✅ Kafka Producer bağlantısı başarıyla kuruldu.")
            return producer
        except Exception as e:
            print(f"⚠️ Kafka bağlantı denemesi ({attempt}/{max_attempts}) başarısız: {e}. 3sn sonra tekrar deneniyor...")
            time.sleep(3)
    
    print("❌ Kafka'ya bağlanılamadı. Çıkılıyor.")
    sys.exit(1)

def load_grouped_telemetry():
    """CSV verilerini zaman damgasına (datetime) göre gruplayarak eşzamanlı fabrika paketleri oluşturur."""
    print(f"📂 '{CSV_FILE}' dosyası okunuyor ve eşzamanlı fabrika verileri zaman damgasına göre gruplanıyor...")
    timestamp_groups = defaultdict(list)
    
    with open(CSV_FILE, mode='r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for row in reader:
            try:
                payload = {
                    "datetime": row['datetime'],
                    "machineID": int(row['machineID']),
                    "volt": float(row['volt']),
                    "rotate": float(row['rotate']),
                    "pressure": float(row['pressure']),
                    "vibration": float(row['vibration'])
                }
                timestamp_groups[row['datetime']].append(payload)
            except (ValueError, KeyError) as e:
                continue

    # Kronolojik olarak sırala
    sorted_batches = sorted(timestamp_groups.items(), key=lambda x: x[0])
    print(f"✅ Toplam {len(sorted_batches)} farklı zaman dilimi yüklendi. (Her zaman diliminde ortalama {len(sorted_batches[0][1]) if sorted_batches else 0} makine bulunuyor).")
    return sorted_batches

def stream_telemetry_data():
    if not os.path.exists(CSV_FILE):
        print(f"❌ Hata: '{CSV_FILE}' dosyası bulunamadı!")
        return

    batches = load_grouped_telemetry()
    if not batches:
        print("❌ Hata: İşlenecek telemetry verisi bulunamadı!")
        return

    print("🚀 Eşzamanlı Fabrika Simülasyonu 24/7 başlatılıyor...")
    print("Çıkış yapmak için CTRL+C tuşlarına basın.\n")

    producer = create_kafka_producer()
    total_sent = 0
    cycle = 1

    try:
        while True:
            print(f"🔄 Telemetry eşzamanlı fabrika döngüsü #{cycle} başlatılıyor...")
            for timestamp, machines in batches:
                try:
                    for machine_payload in machines:
                        producer.send(KAFKA_TOPIC, value=machine_payload)
                        total_sent += 1

                    producer.flush()
                    print(f"📡 [Eşzamanlı Akış] Zaman: {timestamp} | {len(machines)} Makine Verisi Kafka'ya Gönderildi (Toplam: {total_sent})")
                    
                    # Her zaman dilimi arasında 2 saniye bekle
                    time.sleep(2)
                except KafkaError as ke:
                    print(f"⚠️ Kafka gönderim hatası, bekleniyor: {ke}")
                    time.sleep(2)

            cycle += 1
            print(f"🔁 Tüm zaman dilimleri tamamlandı. Döngü #{cycle} kesintisiz olarak baştan başlatılıyor.")

    except KeyboardInterrupt:
        print("\n🛑 Veri akışı kullanıcı tarafından durduruldu.")
    finally:
        if producer:
            producer.flush()
            producer.close()
            print("🔒 Kafka Producer kapatıldı.")

if __name__ == "__main__":
    stream_telemetry_data()
