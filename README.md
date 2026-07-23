# Endüstriyel Sensör Risk Analiz & Kestirimci Bakım Portalı

Bu proje, fabrikalardaki makinelerden gelen canlı sensör verilerini anlık olarak analiz eden, olası arızaları önceden tespit eden ve fabrika yöneticilerine 7/24 canlı takip imkanı sunan **Nokta Atışı Bakım ve Risk Analiz Platformudur**.

---

## 🎯 Projenin Amacı ve Kapsamı

Projenin temel amacı; bir tesisteki **100 adet endüstriyel makinenin** sağlık durumunu kesintisiz izlemek, makineler henüz bozulmadan müdahale edilmesini sağlamak ve plansız üretim duruşlarının önüne geçmektir.

### Kapsam:
- **100 Makinenin Canlı İzlenmesi**: Her 2 saniyede bir tüm makinelerden gelen Titreşim (mm/s) ve Basınç (PSI) ölçümlerinin işlenmesi.
- **Otomatik Risk Sınıflandırması**: Ölçülen sensör değerlerinin anında değerlendirilerek `YÜKSEK RİSK (Kırmızı)`, `KONTROL BEKLENİYOR (SARI)` ve `SAĞLIKLI (Yeşil)` olarak gruplandırılması.
- **Yönetici Kontrol Paneli**: Fabrika yöneticilerinin tesis genel durumunu ve acil müdahale gerektiren makineleri tek bakışta görmesini sağlayan kurumsal arayüz.
- **24 Saatlik Otomatik Veri Temizliği**: Sistemin 7/24 kesintisiz çalışabilmesi için eski ölçüm verilerinin otomatik temizlenmesi ve disk dolmasının önlenmesi.

---

## 🛑 Problem Tanımı

Endüstriyel tesislerde karşılaşılan en büyük zorluklardan biri **plansız makine arızalarıdır**:
1. **Yüksek Tamir ve Duruş Maliyetleri**: Bir makinenin aniden bozulması, tüm üretim hattını durdurarak büyük maddi kayıplara yol açar.
2. **Manuel Takibin Yetersizliği**: Yüzlerce makinenin sensör verilerini insan gücüyle manuel olarak takip etmek imkansızdır.
3. **Geç Müdahale**: Arıza işaretleri (yüksek titreşim veya anormallik) fark edilmediğinde küçük bir parça değişimi yerine büyük mekanik hasarlar oluşur.

---

## 💡 Sunulan Çözüm

Geliştirilen bu sistem ile:
- **Otomatik Erken Uyarı**: Makinelerin titreşim ve basınç değerleri kritik sınırları aştığı anda sistem acil müdahale uyarısı üretir.
- **Tek Ekranda 100 Makine Takibi**: Yönetici panelindeki canlı filo matrisi sayesinde tüm makinelerin anlık durumu renk kodlarıyla sergilenir.
- **Saha Ekibine Yönlendirme**: Riskli makineler için yapılması gereken teknik aksiyonlar (rulman kontrolü, vana ayarı vb.) sistem tarafından otomatik önerilir.

---

## 💻 Sistem Mimarisi (Genel Bakış)

```
[ Sensör Veri Kaynağı (100 Makine) ]
                │
                ▼ (Canlı Veri Akışı)
    [ Veri İşleme & Risk Analizi Motoru ]
                │
                ▼ (Veri Depolama - 24 Saat Otomatik Silme)
     [ Veri Veritabanı ve API Servisi ]
                │
                ▼ (Canlı 2sn Güncelleme)
    [ Kurumsal Yönetici Kontrol Paneli ]
```

---

## 📋 Gerekli Yazılımlar (Sistem Gereksinimleri)

Projeyi çalıştırmak için bilgisayarınızda yalnızca aşağıdaki temel yazılımların bulunması yeterlidir:

1. **Docker & Docker Compose**: Veritabanı servislerinin çalışması için.
2. **Node.js (v18+)**: Arayüz uygulamasını çalıştırmak için.
3. **Python (v3.10+)**: Analiz motoru ve arka plan servisleri için.

---

## 🚀 Otomatik Kurulum ve Çalıştırma Rehberi (Zero-Config)

### Terminalden Ekstra Kurulum Gerekli mi?
**HAYIR!** Projeyi çalıştırmak için elle bağımlılık veya kütüphane kurmanıza gerek yoktur. `./baslat.sh` betiği tüm kurulum sürecini **otomatik olarak kendisi halleder**.

### `./baslat.sh` Neleri Otomatik Yapar?
1. **Python Ortamı & Kütüphaneleri**: `venv` ortamını ve `requirements.txt` içerisindeki tüm Python paketlerini otomatik kontrol eder ve eksikse kurar.
2. **Frontend Bağımlılıkları**: `frontend/node_modules` paketlerini otomatik kurar.
3. **Veritabanları (Docker)**: Kafka ve Cassandra konteynerlerini otomatik ayağa kaldırır.
4. **Servisler & Web Arayüzü**: Simülatörü, Spark motorunu, FastAPI servisini ve React ekranını başlatır.
5. **Otomatik Tarayıcı Açılışı**: Tüm sistem hazır olduğunda varsayılan web tarayıcınızı otomatik açarak canlı paneli (`http://localhost:5173`) karşınıza getirir.

### Çalıştırma Komutu:

Terminalde proje klasöründeyken tek bir komut çalıştırmanız yeterlidir:

```bash
./baslat.sh
```

---

## 🌐 Canlı Bağlantı Adresleri

Sistem başlatıldığında erişebileceğiniz adresler:

- **Yönetici Kontrol Paneli**: [http://localhost:5173](http://localhost:5173) (Otomatik açılır)
- **Canlı Veri API Servisi**: [http://localhost:8000/api/canli-veri](http://localhost:8000/api/canli-veri)
- **Sistem Sağlık Kontrolü**: [http://localhost:8000/health](http://localhost:8000/health)

---

## 🧪 Otomatik Testleri Çalıştırma

Arka plan servislerinin ve risk hesaplama mantığının doğruluğunu test etmek için:

```bash
source venv/bin/activate
PYTHONPATH=. pytest tests/test_backend.py -v
```

---

## 📁 Proje Klasör Yapısı

```
sensor-projesi/
├── .gitignore                # Git tarafından takip edilmeyecek geçici dosyalar
├── README.md                 # Proje kullanım ve tanıtım belgesi
├── requirements.txt          # Otomatik yüklenen Python bağımlılık listesi
├── baslat.sh                 # Tek tıkla otomatik kurulum ve çalıştırma betiği
├── docker-compose.yml        # Altyapı servis yapılandırması
├── api.py                    # Canlı veri sunan arka plan servis uygulaması
├── simulator.py             # 100 makinenin sensör verisini simüle eden servis
├── spark_processor.py       # Canlı veri analiz ve risk hesaplama motoru
├── PdM_telemetry.csv         # 100 makineye ait sensör veri seti
├── tests/                    # Otomatik sistem testleri
│   └── test_backend.py
└── frontend/                 # Kurumsal Yönetici Kontrol Ekranı (React)
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
```

---

## 📄 Lisans
Enes Nuh Göcek - Tüm hakları saklıdır.
