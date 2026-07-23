import os
import time
from pyspark.sql import SparkSession
from pyspark.sql.functions import from_json, col, when
from pyspark.sql.types import StructType, StructField, StringType, IntegerType, DoubleType
from cassandra.cluster import Cluster

# Kafka'dan gelen JSON verisinin şeması
schema = StructType([
    StructField("datetime", StringType(), True),
    StructField("machineID", IntegerType(), True),
    StructField("volt", DoubleType(), True),
    StructField("rotate", DoubleType(), True),
    StructField("pressure", DoubleType(), True),
    StructField("vibration", DoubleType(), True)
])

def init_cassandra_schema():
    """Cassandra keyspace ve 24 saatlik TTL (Time To Live) içeren tablosunu otomatik oluşturur."""
    print("⚡ Cassandra bağlantısı kuruluyor ve 24 saatlik TTL şeması kontrol ediliyor...")
    max_attempts = 10
    for attempt in range(1, max_attempts + 1):
        try:
            cluster = Cluster(['localhost'], port=9042)
            session = cluster.connect()
            
            # Keyspace oluştur
            session.execute("""
                CREATE KEYSPACE IF NOT EXISTS endustri_verileri 
                WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1};
            """)
            
            # 24 Saatlik TTL (86400 saniye) ve datetime DESC sıralamalı Tablo oluştur
            session.execute("""
                CREATE TABLE IF NOT EXISTS endustri_verileri.sensor_risk_durumu (
                    machine_id int,
                    datetime text,
                    volt double,
                    rotate double,
                    pressure double,
                    vibration double,
                    risk_status text,
                    PRIMARY KEY (machine_id, datetime)
                ) WITH CLUSTERING ORDER BY (datetime DESC)
                  AND default_time_to_live = 86400;
            """)
            
            cluster.shutdown()
            print("✅ Cassandra şeması (24 Saatlik TTL ile) hazır.")
            return True
        except Exception as e:
            print(f"⚠️ Cassandra şema kurulumu denemesi ({attempt}/{max_attempts}) bekleniyor: {e}")
            time.sleep(3)
    
    print("❌ Cassandra bağlantısı kurulamadı.")
    return False

def write_to_cassandra(target_df, epoch_id):
    """Her bir microbatch verisini 24 saatlik TTL seçeneği ile Cassandra'ya yazar."""
    try:
        # Native DataFrame isEmpty check (evades Python 3.14 RDD pickling recursion error)
        if target_df.isEmpty():
            return

        df_to_write = target_df.select(
            col("machineID").alias("machine_id"),
            col("datetime"),
            col("volt"),
            col("rotate"),
            col("pressure"),
            col("vibration"),
            col("RiskStatus").alias("risk_status")
        )

        df_to_write.write \
            .format("org.apache.spark.sql.cassandra") \
            .options(table="sensor_risk_durumu", keyspace="endustri_verileri") \
            .option("ttl", "86400") \
            .mode("append") \
            .save()
    except Exception as e:
        print(f"⚠️ Cassandra yazma uyarısı (Epoch #{epoch_id}): {e}")

def process_stream():
    print("🚀 Spark Streaming ve Cassandra İşleme Motoru Başlatılıyor...")
    
    if not init_cassandra_schema():
        return

    checkpoint_dir = os.path.abspath("./spark_checkpoint")
    os.makedirs(checkpoint_dir, exist_ok=True)

    spark = SparkSession.builder \
        .appName("KestirimciBakimMotoru") \
        .config("spark.jars.packages", "org.apache.spark:spark-sql-kafka-0-10_2.12:3.5.1,com.datastax.spark:spark-cassandra-connector_2.12:3.4.1") \
        .config("spark.cassandra.connection.host", "localhost") \
        .config("spark.cassandra.connection.port", "9042") \
        .config("spark.sql.shuffle.partitions", "2") \
        .getOrCreate()
    
    spark.sparkContext.setLogLevel("ERROR")

    # Kafka Stream okuyucu
    raw_stream = spark.readStream \
        .format("kafka") \
        .option("kafka.bootstrap.servers", "localhost:9092") \
        .option("subscribe", "sensor-telemetry") \
        .option("startingOffsets", "latest") \
        .load()

    parsed_stream = raw_stream.selectExpr("CAST(value AS STRING)") \
        .select(from_json(col("value"), schema).alias("data")) \
        .select("data.*")

    # Risk analizi kuralı
    risk_stream = parsed_stream.withColumn(
        "RiskStatus",
        when((col("vibration") > 50) | (col("pressure") > 115), "YUKSEK RISK (KIRMIZI)")
        .when((col("vibration") > 45) | (col("pressure") > 105), "UYARI (SARI)")
        .otherwise("SAĞLIKLI (YEŞİL)")
    )

    print("📊 Real-time analiz akışı başlatıldı. 24 saatlik TTL kaydı Cassandra'ya aktarılıyor...")

    query = risk_stream.writeStream \
        .foreachBatch(write_to_cassandra) \
        .option("checkpointLocation", checkpoint_dir) \
        .outputMode("append") \
        .start()

    try:
        query.awaitTermination()
    except KeyboardInterrupt:
        print("\n🛑 Spark Stream kullanıcı tarafından durduruldu.")
        query.stop()

if __name__ == "__main__":
    process_stream()