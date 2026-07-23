import React from 'react';
import { Activity, Cpu, RefreshCw, Play, Pause, Wifi, WifiOff, Clock } from 'lucide-react';

export default function Header({
  isPolling,
  setIsPolling,
  lastUpdated,
  isFallback,
  onManualRefresh,
  isFetching,
  pollSeconds
}) {
  return (
    <header className="glass-card" style={{ marginBottom: '1.75rem', padding: '1rem 1.75rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        
        {/* Title & System Name */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '46px',
            height: '46px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)',
            border: '1px solid rgba(6, 182, 212, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#38BDF8',
            boxShadow: '0 0 15px rgba(6, 182, 212, 0.2)'
          }}>
            <Cpu size={26} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <h1 style={{ fontSize: '1.35rem', fontWeight: 800, letterSpacing: '-0.02em', background: 'linear-gradient(90deg, #F8FAFC 0%, #94A3B8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Industrial Telemetry
              </h1>
              <span className="badge badge-cyan" style={{ fontSize: '0.68rem', padding: '0.15rem 0.5rem' }}>v2.4 Live</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.1rem' }}>
              Real-time Vibration, Pressure & Risk Analysis Engine
            </p>
          </div>
        </div>

        {/* Live Status & Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          
          {/* Connection Status Badge */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.55rem',
            padding: '0.45rem 0.9rem',
            borderRadius: '10px',
            background: isFallback ? 'rgba(245, 158, 11, 0.1)' : 'rgba(16, 185, 129, 0.1)',
            border: `1px solid ${isFallback ? 'rgba(245, 158, 11, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
            fontSize: '0.8rem',
            fontWeight: 600
          }}>
            <span className={`live-dot ${isFallback ? 'offline' : ''}`} />
            {isFallback ? (
              <span style={{ color: '#FBBF24', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <WifiOff size={14} /> Simulated Telemetry (API Offline)
              </span>
            ) : (
              <span style={{ color: '#34D399', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Wifi size={14} /> API Live (http://localhost:8000)
              </span>
            )}
          </div>

          {/* Refresh Timer & Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <button
              onClick={() => setIsPolling(!isPolling)}
              className="btn"
              title={isPolling ? "Pause 2s Polling" : "Resume 2s Polling"}
              style={{
                borderColor: isPolling ? 'rgba(6, 182, 212, 0.4)' : 'rgba(244, 63, 94, 0.4)',
                color: isPolling ? '#38BDF8' : '#FB7185'
              }}
            >
              {isPolling ? <Pause size={15} /> : <Play size={15} />}
              <span>{isPolling ? 'Live (2s)' : 'Paused'}</span>
            </button>

            <button
              onClick={onManualRefresh}
              className="btn"
              disabled={isFetching}
              title="Manual Fetch Now"
            >
              <RefreshCw size={15} className={isFetching ? 'spin-icon' : ''} style={{ animation: isFetching ? 'spin 1s linear infinite' : 'none' }} />
              <span>Refresh</span>
            </button>
          </div>

          {/* Last Updated Timestamp */}
          {lastUpdated && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              <Clock size={13} />
              <span className="mono-text">{lastUpdated}</span>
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
