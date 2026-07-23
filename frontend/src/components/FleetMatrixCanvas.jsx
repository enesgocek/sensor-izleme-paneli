import React, { useState } from 'react';
import { Cpu, Search, Activity, Gauge, ShieldAlert, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function FleetMatrixCanvas({ machinesData }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState('ALL'); // 'ALL', 'CRITICAL', 'WARNING', 'HEALTHY'

  if (!machinesData || machinesData.length === 0) {
    return (
      <div className="b2b-card" style={{ textAlign: 'center', padding: '2rem' }}>
        <p style={{ color: 'var(--text-muted)' }}>Canlı fabrika filo verisi bekleniyor...</p>
      </div>
    );
  }

  // Filter logic
  const filteredMachines = machinesData.filter(m => {
    const matchesSearch = String(m.makine_id).includes(searchQuery) ||
      String(m.risk_durumu).toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (riskFilter === 'ALL') return true;
    if (riskFilter === 'CRITICAL') return m.risk_durumu === 'YÜKSEK RİSK (KIRMIZI)';
    if (riskFilter === 'WARNING') return m.risk_durumu === 'UYARI (SARI)';
    if (riskFilter === 'HEALTHY') return m.risk_durumu === 'SAĞLIKLI (YEŞİL)';
    return true;
  });

  const criticalCount = machinesData.filter(m => m.risk_durumu === 'YÜKSEK RİSK (KIRMIZI)').length;
  const warningCount = machinesData.filter(m => m.risk_durumu === 'UYARI (SARI)').length;
  const healthyCount = machinesData.filter(m => m.risk_durumu === 'SAĞLIKLI (YEŞİL)').length;

  return (
    <section className="b2b-card" style={{ marginBottom: '1.75rem', padding: '1.5rem' }}>
      
      {/* Canvas Header & Filter Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Cpu size={22} color="#60A5FA" />
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#F8FAFC', letterSpacing: '-0.01em' }}>
              100 MAKİNELİK CANLI FABRİKA FİLOSU MATRİSİ
            </h2>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
            Tüm fabrikanın anlık ünite bazlı sağlık durumu ({filteredMachines.length} / {machinesData.length} ünite gösteriliyor)
          </p>
        </div>

        {/* Search & Tabs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
          
          {/* Search Box */}
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Makine No Ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'rgba(0, 0, 0, 0.3)',
                border: '1px solid var(--border-color)',
                color: '#F8FAFC',
                borderRadius: '8px',
                padding: '0.4rem 0.65rem 0.4rem 2.1rem',
                fontSize: '0.8rem',
                outline: 'none',
                width: '160px'
              }}
            />
          </div>

          {/* Quick Filter Tabs */}
          <div style={{
            display: 'flex',
            background: 'rgba(0, 0, 0, 0.3)',
            padding: '0.2rem',
            borderRadius: '8px',
            border: '1px solid var(--border-color)'
          }}>
            {[
              { id: 'ALL', label: `Tümü (${machinesData.length})` },
              { id: 'CRITICAL', label: `Kırmızı Risk (${criticalCount})` },
              { id: 'WARNING', label: `Kontrol Bekleyen (${warningCount})` },
              { id: 'HEALTHY', label: `Sağlıklı (${healthyCount})` }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setRiskFilter(tab.id)}
                style={{
                  padding: '0.3rem 0.65rem',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  borderRadius: '6px',
                  border: 'none',
                  background: riskFilter === tab.id
                    ? tab.id === 'CRITICAL' ? 'rgba(239, 68, 68, 0.25)' : tab.id === 'WARNING' ? 'rgba(245, 158, 11, 0.25)' : tab.id === 'HEALTHY' ? 'rgba(16, 185, 129, 0.25)' : 'rgba(59, 130, 246, 0.25)'
                    : 'transparent',
                  color: riskFilter === tab.id
                    ? tab.id === 'CRITICAL' ? '#F87171' : tab.id === 'WARNING' ? '#FBBF24' : tab.id === 'HEALTHY' ? '#34D399' : '#60A5FA'
                    : 'var(--text-muted)',
                  cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Fleet Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
        gap: '1rem'
      }}>
        {filteredMachines.map(m => {
          const isCritical = m.risk_durumu === 'YÜKSEK RİSK (KIRMIZI)';
          const isWarning = m.risk_durumu === 'UYARI (SARI)';

          // Vibration percentage relative to 60 mm/s max
          const vibPercent = Math.min(100, Math.max(5, (m.titresim / 60) * 100));
          // Pressure percentage relative to 140 PSI max
          const pressPercent = Math.min(100, Math.max(5, (m.basinc / 140) * 100));

          return (
            <div
              key={m.makine_id}
              className={`b2b-card ${isCritical ? 'card-accent-red' : isWarning ? 'card-accent-yellow' : 'card-accent-green'}`}
              style={{
                padding: '1rem'
              }}
            >
              {/* Header: Machine ID & Status Badge */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Cpu size={16} color={isCritical ? '#F87171' : isWarning ? '#FBBF24' : '#34D399'} />
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#F8FAFC' }}>
                    MAKİNE #{m.makine_id}
                  </h3>
                </div>

                <span className={`badge-status ${isCritical ? 'badge-red' : isWarning ? 'badge-yellow' : 'badge-green'}`} style={{ fontSize: '0.68rem', padding: '0.15rem 0.5rem' }}>
                  {isCritical ? <ShieldAlert size={11} /> : isWarning ? <AlertTriangle size={11} /> : <CheckCircle2 size={11} />}
                  {isCritical ? 'YÜKSEK RİSK' : isWarning ? 'KONTROL BEKLİYOR' : 'SAĞLIKLI'}
                </span>
              </div>

              {/* Timestamp */}
              <div className="mono-text" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '0.65rem' }}>
                Zaman: {m.zaman}
              </div>

              {/* Vibration Meter */}
              <div style={{ marginBottom: '0.55rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', marginBottom: '0.2rem' }}>
                  <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Activity size={12} color="#34D399" /> Titreşim
                  </span>
                  <span className="mono-text" style={{ fontWeight: 700, color: m.titresim > 45 ? '#F87171' : '#34D399' }}>
                    {m.titresim} mm/s
                  </span>
                </div>
                <div style={{ width: '100%', height: '5px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${vibPercent}%`,
                    height: '100%',
                    background: m.titresim > 50 ? '#EF4444' : m.titresim > 45 ? '#F59E0B' : '#10B981',
                    borderRadius: '4px',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>

              {/* Pressure Meter */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', marginBottom: '0.2rem' }}>
                  <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Gauge size={12} color="#FBBF24" /> Basınç
                  </span>
                  <span className="mono-text" style={{ fontWeight: 700, color: m.basinc > 105 ? '#FBBF24' : '#60A5FA' }}>
                    {m.basinc} PSI
                  </span>
                </div>
                <div style={{ width: '100%', height: '5px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${pressPercent}%`,
                    height: '100%',
                    background: m.basinc > 115 ? '#EF4444' : m.basinc > 105 ? '#F59E0B' : '#3B82F6',
                    borderRadius: '4px',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
}
