import React, { useState } from 'react';
import { Cpu, Search, Filter, AlertCircle, CheckCircle, ShieldAlert, Activity, Gauge } from 'lucide-react';

export default function MachineGrid({ machinesData, selectedMachineId, onSelectMachine }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRisk, setFilterRisk] = useState('ALL'); // 'ALL', 'KRITIK', 'RISKLI', 'NORMAL'

  if (!machinesData || machinesData.length === 0) {
    return (
      <div className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
        <p style={{ color: 'var(--text-muted)' }}>No live machine data available...</p>
      </div>
    );
  }

  // Filter machines based on search & status filter
  const filteredMachines = machinesData.filter(m => {
    const matchesSearch = String(m.makine_id).toLowerCase().includes(searchQuery.toLowerCase()) ||
      String(m.risk_durumu).toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;
    if (filterRisk === 'ALL') return true;
    if (filterRisk === 'HIGH_RISK') return m.risk_durumu === 'KRITIK' || m.risk_durumu === 'RISKLI';
    return m.risk_durumu === filterRisk;
  });

  return (
    <div className="glass-card" style={{ padding: '1.5rem', marginTop: '1.75rem' }}>
      
      {/* Grid Controls Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Cpu size={20} color="#38BDF8" />
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Machine Fleet Status Canvas
            </h2>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
            Real-time individual sensor telemetry & risk evaluation matrix ({filteredMachines.length} of {machinesData.length} units)
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          
          {/* Search Box */}
          <div style={{ position: 'relative' }}>
            <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search Machine ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                borderRadius: '8px',
                padding: '0.4rem 0.65rem 0.4rem 2.1rem',
                fontSize: '0.8rem',
                outline: 'none',
                width: '180px'
              }}
            />
          </div>

          {/* Filter Pills */}
          <div style={{ display: 'flex', gap: '0.4rem', background: 'rgba(15, 23, 42, 0.8)', padding: '0.2rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
            {[
              { label: 'All', value: 'ALL' },
              { label: 'High Risk', value: 'HIGH_RISK' },
              { label: 'Normal', value: 'NORMAL' }
            ].map(tab => (
              <button
                key={tab.value}
                onClick={() => setFilterRisk(tab.value)}
                style={{
                  padding: '0.3rem 0.65rem',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  borderRadius: '8px',
                  border: 'none',
                  background: filterRisk === tab.value ? 'rgba(56, 189, 248, 0.2)' : 'transparent',
                  color: filterRisk === tab.value ? '#38BDF8' : 'var(--text-muted)',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1.1rem'
      }}>
        {filteredMachines.map(m => {
          const isCritical = m.risk_durumu === 'KRITIK';
          const isRisk = m.risk_durumu === 'RISKLI';
          const isSelected = selectedMachineId === m.makine_id;

          // Vibration percentage relative to 0.1 mm/s max
          const vibPercent = Math.min(100, Math.max(5, (m.titresim / 0.1) * 100));
          // Pressure percentage relative to 180 PSI max
          const pressPercent = Math.min(100, Math.max(5, (m.basinc / 180) * 100));

          return (
            <div
              key={m.makine_id}
              onClick={() => onSelectMachine && onSelectMachine(m.makine_id)}
              style={{
                background: isSelected ? 'rgba(30, 41, 59, 0.95)' : 'rgba(15, 23, 42, 0.75)',
                border: `1px solid ${
                  isCritical
                    ? 'rgba(244, 63, 94, 0.5)'
                    : isRisk
                      ? 'rgba(245, 158, 11, 0.4)'
                      : isSelected
                        ? 'rgba(56, 189, 248, 0.5)'
                        : 'var(--border-color)'
                }`,
                borderRadius: '14px',
                padding: '1.1rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                position: 'relative',
                boxShadow: isCritical ? '0 0 15px rgba(244, 63, 94, 0.15)' : 'none'
              }}
            >
              {/* Header: Machine Name & Risk Badge */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isCritical ? '#FB7185' : isRisk ? '#FBBF24' : '#38BDF8'
                  }}>
                    <Cpu size={18} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      Machine #{m.makine_id}
                    </h3>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }} className="mono-text">
                      {m.zaman}
                    </span>
                  </div>
                </div>

                <span className={`badge ${isCritical ? 'badge-rose' : isRisk ? 'badge-amber' : 'badge-emerald'}`}>
                  {isCritical ? <ShieldAlert size={12} /> : isRisk ? <AlertCircle size={12} /> : <CheckCircle size={12} />}
                  {m.risk_durumu}
                </span>
              </div>

              {/* Vibration Sensor Bar */}
              <div style={{ marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.25rem' }}>
                  <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Activity size={13} color="#10B981" /> Vibration
                  </span>
                  <span className="mono-text" style={{ fontWeight: 600, color: '#34D399' }}>
                    {m.titresim} mm/s
                  </span>
                </div>
                <div style={{ width: '100%', height: '6px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${vibPercent}%`,
                    height: '100%',
                    background: m.titresim > 0.07 ? '#F43F5E' : m.titresim > 0.05 ? '#F59E0B' : '#10B981',
                    borderRadius: '4px',
                    transition: 'width 0.5s ease'
                  }} />
                </div>
              </div>

              {/* Pressure Sensor Bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.25rem' }}>
                  <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Gauge size={13} color="#F59E0B" /> Pressure
                  </span>
                  <span className="mono-text" style={{ fontWeight: 600, color: '#FBBF24' }}>
                    {m.basinc} PSI
                  </span>
                </div>
                <div style={{ width: '100%', height: '6px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${pressPercent}%`,
                    height: '100%',
                    background: m.basinc > 140 ? '#F43F5E' : m.basinc > 115 ? '#F59E0B' : '#06B6D4',
                    borderRadius: '4px',
                    transition: 'width 0.5s ease'
                  }} />
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
