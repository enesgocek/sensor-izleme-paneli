import React, { useState, useEffect, useCallback } from 'react';
import ExecutiveHeader from './components/ExecutiveHeader';
import ExecutiveOverviewBanner from './components/ExecutiveOverviewBanner';
import CriticalActionCenter from './components/CriticalActionCenter';
import WarningActionCenter from './components/WarningActionCenter';
import FleetMatrixCanvas from './components/FleetMatrixCanvas';
import ExecutiveMinimalChart from './components/ExecutiveMinimalChart';
import { fetchLiveSensorData } from './services/api';

export default function App() {
  const [machinesData, setMachinesData] = useState([]);
  const [historyData, setHistoryData] = useState([]);
  const [isPolling, setIsPolling] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  const [lastUpdated, setLastUpdated] = useState('');
  const [isFetching, setIsFetching] = useState(false);

  // Core Data Fetcher
  const loadData = useCallback(async () => {
    setIsFetching(true);
    const result = await fetchLiveSensorData();
    setIsFetching(false);

    setIsFallback(result.isFallback);
    const nowTime = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLastUpdated(nowTime);

    if (result.data && result.data.length > 0) {
      setMachinesData(result.data);

      // Compute peak (max) & avg metrics for dynamic trend visualization
      const vibValues = result.data.map(m => m.titresim || 0);
      const pressValues = result.data.map(m => m.basinc || 0);

      const maxVib = Math.max(...vibValues);
      const avgVib = vibValues.reduce((sum, v) => sum + v, 0) / vibValues.length;

      const maxPress = Math.max(...pressValues);
      const avgPress = pressValues.reduce((sum, p) => sum + p, 0) / pressValues.length;

      const newPoint = {
        zaman: result.data[0]?.zaman || nowTime,
        maxTitresim: Number(maxVib.toFixed(2)),
        avgTitresim: Number(avgVib.toFixed(2)),
        maxBasinc: Number(maxPress.toFixed(1)),
        avgBasinc: Number(avgPress.toFixed(1))
      };

      setHistoryData(prevHistory => {
        const updated = [...prevHistory, newPoint];
        if (updated.length > 25) {
          return updated.slice(updated.length - 25);
        }
        return updated;
      });
    }
  }, []);

  // 2-Second Live Polling Loop
  useEffect(() => {
    loadData();

    if (!isPolling) return;

    const intervalId = setInterval(() => {
      loadData();
    }, 2000);

    return () => clearInterval(intervalId);
  }, [isPolling, loadData]);

  // Group machines by priority status
  const criticalMachines = machinesData.filter(m => m.risk_durumu === 'YÜKSEK RİSK (KIRMIZI)');
  const warningMachines = machinesData.filter(m => m.risk_durumu === 'UYARI (SARI)');

  return (
    <div className="executive-container">
      {/* Executive Navbar Header */}
      <ExecutiveHeader
        isPolling={isPolling}
        setIsPolling={setIsPolling}
        lastUpdated={lastUpdated}
        isFallback={isFallback}
        onManualRefresh={loadData}
        isFetching={isFetching}
      />

      {/* High-Impact Executive KPI Overview Banner */}
      <ExecutiveOverviewBanner machinesData={machinesData} />

      {/* Priority 1: Critical Incident Panel (High Risk Red Machines) */}
      <CriticalActionCenter criticalMachines={criticalMachines} />

      {/* Priority 2: Monitoring Panel (Warning Yellow Machines) */}
      <WarningActionCenter warningMachines={warningMachines} />

      {/* Priority 3: 100-Machine Live Fleet Canvas Grid (All 100 Factory Machines) */}
      <FleetMatrixCanvas machinesData={machinesData} />

      {/* Priority 4: Dynamic Dual-Axis Telemetry Trend Line Chart */}
      <ExecutiveMinimalChart historyData={historyData} />
    </div>
  );
}
