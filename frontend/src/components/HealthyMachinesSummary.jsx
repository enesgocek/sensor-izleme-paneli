import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Cpu, Activity, Gauge } from 'lucide-react';

export default function HealthyMachinesSummary({ healthyMachines }) {
  const [isOpen, setIsOpen] = useState(false);

  if (healthyMachines.length === 0) return null;

  return (
    <section style={{ marginBottom: '1.75rem' }}>
      {/* Minimal Corporate Collapsible Header Bar */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="corporate-card"
        style={{
          padding: '0.85rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          borderLeft: '4px solid #059669',
          background: '#FFFFFF'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '6px',
            background: 'var(--corporate-green-bg)',
            border: '1px solid var(--corporate-green-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#059669'
          }}>
            <CheckCircle2 size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              SAĞLIKLI ÇALIŞAN MAKİNELER
              <span className="badge-status badge-green" style={{ fontSize: '0.68rem', padding: '0.15rem 0.5rem' }}>
                {healthyMachines.length} Adet Nominal
              </span>
            </h3>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              Müdahale gerektirmeyen nominal çalışan makineler dikkat dağıtmaması için gizlenmiştir
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 600 }}>
          <span>{isOpen ? 'Listeyi Gizle' : 'Listeyi İncele'}</span>
          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </div>

      {/* Expanded Healthy List */}
      {isOpen && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
          gap: '0.75rem',
          marginTop: '0.75rem'
        }}>
          {healthyMachines.map(m => (
            <div
              key={m.makine_id}
              style={{
                background: '#FFFFFF',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '0.65rem 0.85rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Cpu size={13} color="#059669" /> Makine #{m.makine_id}
                </span>
                <span className="mono-text" style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
                  {m.zaman}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                <span>Vib: <strong className="mono-text" style={{ color: '#059669' }}>{m.titresim}</strong></span>
                <span>Basınç: <strong className="mono-text" style={{ color: '#2563EB' }}>{m.basinc}</strong></span>
              </div>
            </div>
          ))}
        </div>
      )}

    </section>
  );
}
