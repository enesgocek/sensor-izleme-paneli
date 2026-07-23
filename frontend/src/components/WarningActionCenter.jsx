import React from 'react';
import { AlertTriangle, Activity, Gauge, Eye } from 'lucide-react';

export default function WarningActionCenter({ warningMachines }) {
  if (warningMachines.length === 0) return null;

  return (
    <section style={{ marginBottom: '1.75rem' }}>
      
      {/* Section Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{
            width: '34px',
            height: '34px',
            borderRadius: '8px',
            background: 'var(--b2b-yellow-bg)',
            border: '1px solid var(--b2b-yellow-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FBBF24'
          }}>
            <AlertTriangle size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#F8FAFC' }}>
              KONTROL BEKLENEN MAKİNELER
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Nominal sınırların üzerinde olan ancak duruş riski taşımayan üniteler
            </p>
          </div>
        </div>

        <span className="badge-status badge-yellow">
          {warningMachines.length} Adet Kontrol Bekleyen Makine
        </span>
      </div>

      {/* Warning Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
        gap: '1rem'
      }}>
        {warningMachines.map(m => (
          <div key={m.makine_id} className="b2b-card card-accent-yellow">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
              <div>
                <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#F8FAFC' }}>
                  MAKİNE #{m.makine_id}
                </h4>
                <span className="mono-text" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  {m.zaman}
                </span>
              </div>
              <span className="badge-status badge-yellow" style={{ fontSize: '0.68rem' }}>
                KONTROL BEKLENİYOR
              </span>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'rgba(0, 0, 0, 0.2)',
              padding: '0.6rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid var(--border-color)',
              fontSize: '0.78rem'
            }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-secondary)' }}>
                <Activity size={13} color="#FBBF24" /> Titreşim:
                <strong className="mono-text" style={{ color: '#FBBF24' }}>{m.titresim} mm/s</strong>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-secondary)' }}>
                <Gauge size={13} color="#60A5FA" /> Basınç:
                <strong className="mono-text" style={{ color: '#60A5FA' }}>{m.basinc} PSI</strong>
              </span>
            </div>

            <div style={{ marginTop: '0.55rem', fontSize: '0.74rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Eye size={12} color="#FBBF24" />
              <span>Vardiya değişiminde önleyici kontrol tavsiye edilir.</span>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
