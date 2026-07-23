import React from 'react';
import { ShieldCheck, RefreshCw, Pause, Play, Clock, Server } from 'lucide-react';

export default function ExecutiveHeader({
  isPolling,
  setIsPolling,
  lastUpdated,
  isFallback,
  onManualRefresh,
  isFetching
}) {
  return (
    <header style={{
      background: 'var(--bg-header)',
      borderBottom: '1px solid var(--border-color)',
      borderRadius: '14px',
      padding: '1.1rem 1.85rem',
      marginBottom: '1.75rem'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        
        {/* Brand & Title Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '10px',
            background: 'rgba(59, 130, 246, 0.15)',
            border: '1px solid rgba(59, 130, 246, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#60A5FA'
          }}>
            <ShieldCheck size={24} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#F8FAFC', letterSpacing: '-0.01em' }}>
              Fabrika Operasyon & İdari Yönetim Portalı
            </h1>
          </div>
        </div>

        {/* System Controls & Connection Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          
          {/* Connection Status Pill */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.55rem',
            padding: '0.4rem 0.85rem',
            borderRadius: '8px',
            background: isFallback ? 'rgba(245, 158, 11, 0.12)' : 'rgba(16, 185, 129, 0.12)',
            border: `1px solid ${isFallback ? 'rgba(245, 158, 11, 0.35)' : 'rgba(16, 185, 129, 0.35)'}`,
            fontSize: '0.78rem',
            fontWeight: 600,
            color: isFallback ? '#FBBF24' : '#34D399'
          }}>
            <Server size={14} />
            {isFallback ? 'Simüle Edilen Veri Akışı' : 'Canlı Sistem Akışı'}
          </div>

          {/* Polling Toggle */}
          <button
            onClick={() => setIsPolling(!isPolling)}
            className="btn-b2b"
            style={{
              borderColor: isPolling ? 'rgba(59, 130, 246, 0.4)' : 'rgba(239, 68, 68, 0.4)',
              color: isPolling ? '#60A5FA' : '#F87171'
            }}
          >
            {isPolling ? <Pause size={14} /> : <Play size={14} />}
            <span>{isPolling ? 'Canlı Akış (2sn)' : 'Durduruldu'}</span>
          </button>

          {/* Refresh Button */}
          <button
            onClick={onManualRefresh}
            className="btn-b2b"
            disabled={isFetching}
          >
            <RefreshCw size={14} style={{ animation: isFetching ? 'spin 1s linear infinite' : 'none' }} />
            <span>Verileri Yenile</span>
          </button>

          {/* Timestamp */}
          {lastUpdated && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              <Clock size={13} />
              <span className="mono-text">Güncelleme: {lastUpdated}</span>
            </div>
          )}

        </div>

      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </header>
  );
}
