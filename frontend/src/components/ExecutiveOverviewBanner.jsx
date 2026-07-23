import React from 'react';
import { AlertOctagon, AlertTriangle, CheckCircle2, Activity } from 'lucide-react';

export default function ExecutiveOverviewBanner({ machinesData }) {
  const totalMachines = machinesData.length;
  const criticalCount = machinesData.filter(m => m.risk_durumu === 'YÜKSEK RİSK (KIRMIZI)').length;
  const warningCount = machinesData.filter(m => m.risk_durumu === 'UYARI (SARI)').length;
  const healthyCount = machinesData.filter(m => m.risk_durumu === 'SAĞLIKLI (YEŞİL)').length;

  const isCriticalOverall = criticalCount > 0;
  const isWarningOverall = !isCriticalOverall && warningCount > 0;

  // Averages
  const avgVibration = totalMachines > 0
    ? (machinesData.reduce((acc, cur) => acc + (cur.titresim || 0), 0) / totalMachines).toFixed(2)
    : '0.00';

  const avgPressure = totalMachines > 0
    ? (machinesData.reduce((acc, cur) => acc + (cur.basinc || 0), 0) / totalMachines).toFixed(1)
    : '0.0';

  return (
    <div style={{ marginBottom: '1.75rem' }}>
      
      {/* GLOBAL PLANT STATUS HERO CARD */}
      <div style={{
        borderRadius: '12px',
        padding: '1.35rem 1.85rem',
        marginBottom: '1.25rem',
        background: isCriticalOverall
          ? 'rgba(239, 68, 68, 0.12)'
          : isWarningOverall
            ? 'rgba(245, 158, 11, 0.12)'
            : 'rgba(16, 185, 129, 0.12)',
        border: `1.5px solid ${
          isCriticalOverall
            ? 'rgba(239, 68, 68, 0.5)'
            : isWarningOverall
              ? 'rgba(245, 158, 11, 0.5)'
              : 'rgba(16, 185, 129, 0.4)'
        }`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1.25rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: isCriticalOverall ? '#EF4444' : isWarningOverall ? '#F59E0B' : '#10B981',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
          }}>
            {isCriticalOverall ? (
              <AlertOctagon size={28} />
            ) : isWarningOverall ? (
              <AlertTriangle size={28} />
            ) : (
              <CheckCircle2 size={28} />
            )}
          </div>

          <div>
            <div style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: isCriticalOverall ? '#F87171' : isWarningOverall ? '#FBBF24' : '#34D399'
            }}>
              FABRİKA GENEL OPERASYON DURUMU
            </div>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: 800,
              color: '#F8FAFC',
              letterSpacing: '-0.01em',
              marginTop: '0.1rem'
            }}>
              {isCriticalOverall
                ? `KRİTİK ALARM: ${criticalCount} MAKİNEDE ACİL MÜDAHALE GEREKİYOR!`
                : isWarningOverall
                  ? `DİKKAT: ${warningCount} MAKİNE KONTROL BEKLİYOR`
                  : 'TÜM ÜRETİM HATLARI STABİL VE GÜVENLİ MÜKEMMELLİKTE'}
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
              {isCriticalOverall
                ? 'Kritik limit aşımı yapan makineler en üstteki Acil Müdahale Panelinde görüntülenir.'
                : isWarningOverall
                  ? 'Kontrol beklenen makineler Yakın Takip Panelinde gösterilmektedir.'
                  : 'Tüm makineler nominal toleranslar dahilinde kesintisiz çalışmaktadır.'}
            </p>
          </div>
        </div>

        {/* Total Machines Summary Pill */}
        <div style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          padding: '0.65rem 1.25rem',
          borderRadius: '8px',
          textAlign: 'right'
        }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
            Toplam İzlenen Filo
          </div>
          <div className="mono-text" style={{ fontSize: '1.4rem', fontWeight: 800, color: '#F8FAFC' }}>
            {totalMachines} Ünite Canlı
          </div>
        </div>
      </div>

      {/* B2B METRIC KPI CARDS */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '1.1rem'
      }}>
        {/* Card 1: High Risk */}
        <div className={`b2b-card ${criticalCount > 0 ? 'card-accent-red' : ''}`}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              Yüksek Riskli Makineler
            </span>
            <div style={{
              width: '32px', height: '32px', borderRadius: '6px',
              background: 'var(--b2b-red-bg)', border: '1px solid var(--b2b-red-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F87171'
            }}>
              <AlertOctagon size={18} />
            </div>
          </div>
          <div className="mono-text" style={{ fontSize: '1.95rem', fontWeight: 800, color: criticalCount > 0 ? '#F87171' : '#F8FAFC', margin: '0.35rem 0 0.1rem 0' }}>
            {criticalCount} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>Makine</span>
          </div>
          <span className={`badge-status ${criticalCount > 0 ? 'badge-red' : 'badge-green'}`}>
            {criticalCount > 0 ? 'Acil Müdahale Et' : 'Kritik Risk Yok'}
          </span>
        </div>

        {/* Card 2: Warning */}
        <div className={`b2b-card ${warningCount > 0 ? 'card-accent-yellow' : ''}`}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              Kontrol beklenen makineler
            </span>
            <div style={{
              width: '32px', height: '32px', borderRadius: '6px',
              background: 'var(--b2b-yellow-bg)', border: '1px solid var(--b2b-yellow-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FBBF24'
            }}>
              <AlertTriangle size={18} />
            </div>
          </div>
          <div className="mono-text" style={{ fontSize: '1.95rem', fontWeight: 800, color: warningCount > 0 ? '#FBBF24' : '#F8FAFC', margin: '0.35rem 0 0.1rem 0' }}>
            {warningCount} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>Makine</span>
          </div>
          <span className={`badge-status ${warningCount > 0 ? 'badge-yellow' : 'badge-green'}`}>
            {warningCount > 0 ? 'Yakın Takip Önerilir' : 'Uyarı Yok'}
          </span>
        </div>

        {/* Card 3: Healthy */}
        <div className="b2b-card card-accent-green">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              Sağlıklı Makineler
            </span>
            <div style={{
              width: '32px', height: '32px', borderRadius: '6px',
              background: 'var(--b2b-green-bg)', border: '1px solid var(--b2b-green-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#34D399'
            }}>
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div className="mono-text" style={{ fontSize: '1.95rem', fontWeight: 800, color: '#34D399', margin: '0.35rem 0 0.1rem 0' }}>
            {healthyCount} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>Makine</span>
          </div>
          <span className="badge-status badge-green">
            Nominal Operasyon
          </span>
        </div>

        {/* Card 4: Sensor Averages */}
        <div className="b2b-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              Fabrika Sensör Ortalamaları
            </span>
            <div style={{
              width: '32px', height: '32px', borderRadius: '6px',
              background: 'var(--b2b-blue-bg)', border: '1px solid var(--b2b-blue-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#60A5FA'
            }}>
              <Activity size={18} />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '1.25rem', margin: '0.4rem 0 0.1rem 0' }}>
            <div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Titreşim</div>
              <div className="mono-text" style={{ fontSize: '1.3rem', fontWeight: 800, color: '#34D399' }}>
                {avgVibration} <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>mm/s</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Basınç</div>
              <div className="mono-text" style={{ fontSize: '1.3rem', fontWeight: 800, color: '#FBBF24' }}>
                {avgPressure} <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>PSI</span>
              </div>
            </div>
          </div>
          <span className="badge-status badge-blue">
            Genel Ortalama
          </span>
        </div>

      </div>

    </div>
  );
}
