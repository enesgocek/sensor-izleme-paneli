import React from 'react';
import { ShieldAlert, AlertOctagon, Wrench, Activity, Gauge, CheckCircle2 } from 'lucide-react';

export default function CriticalActionCenter({ criticalMachines }) {
  return (
    <section style={{ marginBottom: '1.75rem' }}>
      
      {/* Section Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            background: 'var(--b2b-red-bg)',
            border: '1px solid var(--b2b-red-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#F87171'
          }}>
            <ShieldAlert size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#F8FAFC', letterSpacing: '-0.01em' }}>
              ACİL MÜDAHALE GEREKTİREN MAKİNELER (YÜKSEK RİSK)
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Aşırı titreşim veya basınç aşımı nedeniyle derhal aksiyon alınması gereken kritik üniteler
            </p>
          </div>
        </div>

        <span className="badge-status badge-red">
          {criticalMachines.length} Adet Acil Müdahale
        </span>
      </div>

      {/* Critical Machine Cards Grid */}
      {criticalMachines.length === 0 ? (
        <div className="b2b-card" style={{
          textAlign: 'center',
          padding: '2rem 1.5rem',
          borderColor: 'var(--b2b-green-border)',
          background: 'var(--b2b-green-bg)'
        }}>
          <CheckCircle2 size={36} color="#34D399" style={{ margin: '0 auto 0.5rem auto' }} />
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#34D399' }}>
            Şu An Acil Müdahale Gerektiren Kırmızı Riskli Makine Yok
          </h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
            Tesis genelindeki tüm makineler güvenli tolerans limitleri içerisinde çalışmaktadır.
          </p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '1.1rem'
        }}>
          {criticalMachines.map(m => {
            const isVibHigh = m.titresim > 45.0;
            const isPressHigh = m.basinc > 110.0;

            let tavsiye = "Teknik ekibi kontrol için derhal makineye yönlendirin.";
            if (isVibHigh && isPressHigh) {
              tavsiye = "⚠️ Aşırı titreşim ve basınç yükselmesi. Rulman ve vana contalarını kontrol ettirin.";
            } else if (isVibHigh) {
              tavsiye = "⚠️ Titreşim seviyesi kritik sınırda. Mekanik dengesizlik veya mil aşınması kontrol edilmeli.";
            } else if (isPressHigh) {
              tavsiye = "⚠️ Yüksek hat basıncı. Tahliye vanasını kontrol edin ve hattan yükü azaltın.";
            }

            return (
              <div key={m.makine_id} className="b2b-card card-accent-red">
                
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      background: 'var(--b2b-red-bg)',
                      border: '1px solid var(--b2b-red-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#F87171'
                    }}>
                      <AlertOctagon size={20} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#F8FAFC' }}>
                        MAKİNE #{m.makine_id}
                      </h3>
                      <span className="mono-text" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        Zaman: {m.zaman}
                      </span>
                    </div>
                  </div>

                  <span className="badge-status badge-red">
                    YÜKSEK RİSK
                  </span>
                </div>

                {/* Values Callouts */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '0.75rem',
                  marginBottom: '0.85rem',
                  background: 'rgba(0, 0, 0, 0.25)',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)'
                }}>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem', fontWeight: 600 }}>
                      <Activity size={13} color="#F87171" /> Titreşim Oranı
                    </div>
                    <div className="mono-text" style={{ fontSize: '1.3rem', fontWeight: 800, color: '#F87171', marginTop: '0.1rem' }}>
                      {m.titresim} <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>mm/s</span>
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem', fontWeight: 600 }}>
                      <Gauge size={13} color="#FBBF24" /> Sistem Basıncı
                    </div>
                    <div className="mono-text" style={{ fontSize: '1.3rem', fontWeight: 800, color: '#FBBF24', marginTop: '0.1rem' }}>
                      {m.basinc} <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>PSI</span>
                    </div>
                  </div>
                </div>

                {/* Directive Box */}
                <div style={{
                  background: 'var(--b2b-red-bg)',
                  border: '1px solid var(--b2b-red-border)',
                  borderRadius: '8px',
                  padding: '0.65rem 0.85rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.55rem'
                }}>
                  <Wrench size={16} color="#F87171" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#F87171', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                      Saha Eylem Yönlendirmesi:
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#F8FAFC', fontWeight: 500, marginTop: '0.1rem' }}>
                      {tavsiye}
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </section>
  );
}
