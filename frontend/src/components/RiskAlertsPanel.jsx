import React from 'react';
import { AlertOctagon, ShieldAlert, CheckCircle2, Bell, ArrowRight } from 'lucide-react';

export default function RiskAlertsPanel({ alertLogs }) {
  return (
    <div className="glass-card" style={{ padding: '1.5rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* Panel Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: 'rgba(244, 63, 94, 0.15)',
            border: '1px solid rgba(244, 63, 94, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FB7185'
          }}>
            <Bell size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Live Event Feed
            </h3>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              Risk & Critical Alerts Audit Log
            </span>
          </div>
        </div>

        <span className="badge badge-rose">
          {alertLogs.length} Events
        </span>
      </div>

      {/* Log Feed Items */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        maxHeight: '340px',
        paddingRight: '0.2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
      }}>
        {alertLogs.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '2.5rem 1rem',
            background: 'rgba(15, 23, 42, 0.4)',
            borderRadius: '12px',
            border: '1px border-dashed rgba(255, 255, 255, 0.08)'
          }}>
            <CheckCircle2 size={32} color="#34D399" style={{ margin: '0 auto 0.5rem auto' }} />
            <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 600 }}>All Systems Nominal</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>No critical anomaly detected in recent cycle</p>
          </div>
        ) : (
          alertLogs.map((log, index) => {
            const isCritical = log.risk_durumu === 'KRITIK';
            return (
              <div
                key={index}
                style={{
                  background: isCritical ? 'rgba(244, 63, 94, 0.08)' : 'rgba(245, 158, 11, 0.08)',
                  borderLeft: `4px solid ${isCritical ? '#F43F5E' : '#F59E0B'}`,
                  borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRight: '1px solid rgba(255, 255, 255, 0.05)',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '10px',
                  padding: '0.8rem 0.95rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: isCritical ? '#FB7185' : '#FBBF24', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    {isCritical ? <AlertOctagon size={14} /> : <ShieldAlert size={14} />}
                    Machine #{log.makine_id} - {log.risk_durumu}
                  </span>
                  <span className="mono-text" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {log.zaman}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  <span>Vib: <strong style={{ color: '#F8FAFC' }}>{log.titresim} mm/s</strong></span>
                  <span>Press: <strong style={{ color: '#F8FAFC' }}>{log.basinc} PSI</strong></span>
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
