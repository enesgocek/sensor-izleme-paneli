import React from 'react';
import { Cpu, AlertTriangle, Gauge, Activity, TrendingUp, TrendingDown } from 'lucide-react';

export default function StatCards({ machinesData }) {
  // Calculations
  const totalMachines = machinesData ? new Set(machinesData.map(m => m.makine_id)).size : 0;
  
  const criticalCount = machinesData ? machinesData.filter(m => m.risk_durumu === 'KRITIK').length : 0;
  const riskCount = machinesData ? machinesData.filter(m => m.risk_durumu === 'RISKLI').length : 0;
  const totalHighRisk = criticalCount + riskCount;

  const avgVibration = machinesData && machinesData.length > 0
    ? (machinesData.reduce((acc, cur) => acc + (cur.titresim || 0), 0) / machinesData.length).toFixed(4)
    : '0.0000';

  const avgPressure = machinesData && machinesData.length > 0
    ? (machinesData.reduce((acc, cur) => acc + (cur.basinc || 0), 0) / machinesData.length).toFixed(1)
    : '0.0';

  const cards = [
    {
      title: 'Active Machines',
      value: totalMachines,
      unit: 'Units Online',
      icon: Cpu,
      color: '#38BDF8',
      bgGlow: 'rgba(56, 189, 248, 0.12)',
      border: 'rgba(56, 189, 248, 0.25)',
      badgeText: '100% Operational',
      badgeClass: 'badge-cyan'
    },
    {
      title: 'High-Risk Alerts',
      value: totalHighRisk,
      unit: `${criticalCount} Critical | ${riskCount} Warning`,
      icon: AlertTriangle,
      color: totalHighRisk > 0 ? '#FB7185' : '#34D399',
      bgGlow: totalHighRisk > 0 ? 'rgba(244, 63, 94, 0.15)' : 'rgba(16, 185, 129, 0.12)',
      border: totalHighRisk > 0 ? 'rgba(244, 63, 94, 0.4)' : 'rgba(16, 185, 129, 0.25)',
      badgeText: totalHighRisk > 0 ? `${criticalCount} Critical Action Required` : 'Optimal Safety',
      badgeClass: totalHighRisk > 0 ? 'badge-rose' : 'badge-emerald',
      isAlert: totalHighRisk > 0
    },
    {
      title: 'Avg Vibration Rate',
      value: avgVibration,
      unit: 'mm/s',
      icon: Activity,
      color: Number(avgVibration) > 0.06 ? '#FBBF24' : '#34D399',
      bgGlow: 'rgba(16, 185, 129, 0.12)',
      border: 'rgba(16, 185, 129, 0.25)',
      badgeText: 'Nominal < 0.07',
      badgeClass: Number(avgVibration) > 0.06 ? 'badge-amber' : 'badge-emerald'
    },
    {
      title: 'Avg System Pressure',
      value: avgPressure,
      unit: 'PSI',
      icon: Gauge,
      color: Number(avgPressure) > 130 ? '#FBBF24' : '#06B6D4',
      bgGlow: 'rgba(6, 182, 212, 0.12)',
      border: 'rgba(6, 182, 212, 0.25)',
      badgeText: 'Threshold 150 PSI',
      badgeClass: 'badge-cyan'
    }
  ];

  return (
    <div className="stats-grid">
      {cards.map((card, index) => {
        const IconComponent = card.icon;
        return (
          <div
            key={index}
            className="glass-card"
            style={{
              position: 'relative',
              overflow: 'hidden',
              border: `1px solid ${card.border}`,
              boxShadow: card.isAlert ? '0 0 25px rgba(244, 63, 94, 0.2)' : 'none'
            }}
          >
            {/* Background Glow */}
            <div style={{
              position: 'absolute',
              top: '-30px',
              right: '-30px',
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              background: card.bgGlow,
              filter: 'blur(30px)',
              pointerEvents: 'none'
            }} />

            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
              <div>
                <span style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
                  {card.title}
                </span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem', marginTop: '0.2rem' }}>
                  <span className="mono-text" style={{ fontSize: '1.85rem', fontWeight: 800, color: card.color }}>
                    {card.value}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {card.unit}
                  </span>
                </div>
              </div>

              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: card.bgGlow,
                border: `1px solid ${card.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: card.color
              }}>
                <IconComponent size={22} />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.6rem', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <span className={`badge ${card.badgeClass}`}>
                {card.badgeText}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
