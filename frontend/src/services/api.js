const API_URL = 'http://localhost:8000/api/canli-veri';

// Helper to generate Turkish fallback telemetry data
const generateMockData = () => {
  const now = new Date();
  const mockMachines = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  
  return mockMachines.map((mId, index) => {
    // Machine 3 and 7 are high risk for clear executive demonstration, 5 is warning
    const isCritical = index === 2 || (index === 6 && Math.random() < 0.6);
    const isWarning = !isCritical && (index === 4 || Math.random() < 0.25);
    
    const timeStr = new Date(now.getTime() - index * 1000).toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });

    const vibration = isCritical 
      ? Number((55.0 + Math.random() * 25.0).toFixed(2)) 
      : isWarning 
        ? Number((42.0 + Math.random() * 10.0).toFixed(2)) 
        : Number((25.0 + Math.random() * 12.0).toFixed(2));

    const pressure = isCritical 
      ? Number((125.0 + Math.random() * 35.0).toFixed(1)) 
      : isWarning 
        ? Number((108.0 + Math.random() * 15.0).toFixed(1)) 
        : Number((85.0 + Math.random() * 20.0).toFixed(1));

    const riskStatus = isCritical 
      ? 'YÜKSEK RİSK (KIRMIZI)' 
      : isWarning 
        ? 'UYARI (SARI)' 
        : 'SAĞLIKLI (YEŞİL)';

    return {
      makine_id: mId,
      zaman: timeStr,
      titresim: vibration,
      basinc: pressure,
      risk_durumu: riskStatus
    };
  });
};

export const fetchLiveSensorData = async () => {
  try {
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP hatası! Durum: ${response.status}`);
    }

    const json = await response.json();
    const rawList = json.veriler || json.data || json || [];

    if (!Array.isArray(rawList) || rawList.length === 0) {
      return {
        success: true,
        isFallback: true,
        data: generateMockData()
      };
    }

    const normalizedData = rawList.map((item, idx) => {
      const makineId = item.makine_id ?? item.machine_id ?? (idx + 1);
      
      let rawZaman = item.zaman ?? item.datetime ?? new Date().toLocaleTimeString('tr-TR');
      let formattedTime = rawZaman;
      if (typeof rawZaman === 'string' && rawZaman.includes('T')) {
        const d = new Date(rawZaman);
        formattedTime = !isNaN(d) ? d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : rawZaman;
      } else if (typeof rawZaman === 'string' && rawZaman.includes(' ')) {
        formattedTime = rawZaman.split(' ')[1] || rawZaman;
      }

      const titresim = Number(item.titresim ?? item.vibration ?? 0);
      const basinc = Number(item.basinc ?? item.pressure ?? 0);
      
      let rawRisk = String(item.risk_durumu ?? item.risk_status ?? 'SAĞLIKLI (YEŞİL)').toUpperCase();
      
      let normalizedRisk = 'SAĞLIKLI (YEŞİL)';
      if (rawRisk.includes('KIRMIZI') || rawRisk.includes('YUKSEK') || rawRisk.includes('YÜKSEK') || rawRisk.includes('KRIT')) {
        normalizedRisk = 'YÜKSEK RİSK (KIRMIZI)';
      } else if (rawRisk.includes('SARI') || rawRisk.includes('UYARI') || rawRisk.includes('RISK')) {
        normalizedRisk = 'UYARI (SARI)';
      }

      return {
        makine_id: makineId,
        zaman: formattedTime,
        titresim: Number(titresim.toFixed(2)),
        basinc: Number(basinc.toFixed(1)),
        risk_durumu: normalizedRisk
      };
    });

    return {
      success: true,
      isFallback: false,
      data: normalizedData
    };
  } catch (error) {
    console.warn('API bağlantısı başarısız, simülasyon akışına geçiliyor:', error.message);
    return {
      success: false,
      isFallback: true,
      error: error.message,
      data: generateMockData()
    };
  }
};
