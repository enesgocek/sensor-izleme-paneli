import React, { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine
} from 'recharts';
import { Activity, Gauge, Eye, Layers } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-recharts-tooltip">
        <div className="tooltip-time">Timestamp: {label}</div>
        {payload.map((entry, index) => (
          <div key={index} className="tooltip-row">
            <span className="tooltip-label">
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: entry.color }} />
              {entry.name}:
            </span>
            <span className="tooltip-val">
              {entry.value} {entry.name.toLowerCase().includes('titresim') || entry.name.toLowerCase().includes('vibration') ? 'mm/s' : 'PSI'}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function LiveTrendChart({ historyData }) {
  const [viewMode, setViewMode] = useState('combined'); // 'combined', 'vibration', 'pressure'
  const [selectedMachine, setSelectedMachine] = useState('all');

  // Filter history if specific machine is selected
  const availableMachines = Array.from(new Set(historyData.map(d => d.makine_id))).sort((a, b) => a - b);
  
  const filteredData = selectedMachine === 'all'
    ? historyData
    : historyData.filter(d => String(d.makine_id) === String(selectedMachine));

  return (
    <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '0' }}>
      
      {/* Chart Header & Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Activity size={20} color="#38BDF8" />
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Real-Time Telemetry Trends
            </h2>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
            Synchronized 2-second stream for Vibration (mm/s) and Pressure (PSI)
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          
          {/* Machine Filter Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Machine:</label>
            <select
              value={selectedMachine}
              onChange={(e) => setSelectedMachine(e.target.value)}
              style={{
                background: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                borderRadius: '8px',
                padding: '0.35rem 0.65rem',
                fontSize: '0.8rem',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="all">All Machines (Average)</option>
              {availableMachines.map(mId => (
                <option key={mId} value={mId}>Machine #{mId}</option>
              ))}
            </select>
          </div>

          {/* Metric View Modes */}
          <div style={{
            display: 'flex',
            background: 'rgba(15, 23, 42, 0.8)',
            padding: '0.2rem',
            borderRadius: '10px',
            border: '1px solid var(--border-color)'
          }}>
            <button
              onClick={() => setViewMode('combined')}
              style={{
                padding: '0.3rem 0.65rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                borderRadius: '8px',
                border: 'none',
                background: viewMode === 'combined' ? 'rgba(56, 189, 248, 0.2)' : 'transparent',
                color: viewMode === 'combined' ? '#38BDF8' : 'var(--text-muted)',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              Both
            </button>
            <button
              onClick={() => setViewMode('vibration')}
              style={{
                padding: '0.3rem 0.65rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                borderRadius: '8px',
                border: 'none',
                background: viewMode === 'vibration' ? 'rgba(16, 185, 129, 0.2)' : 'transparent',
                color: viewMode === 'vibration' ? '#34D399' : 'var(--text-muted)',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              Vibration
            </button>
            <button
              onClick={() => setViewMode('pressure')}
              style={{
                padding: '0.3rem 0.65rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                borderRadius: '8px',
                border: 'none',
                background: viewMode === 'pressure' ? 'rgba(245, 158, 11, 0.2)' : 'transparent',
                color: viewMode === 'pressure' ? '#FBBF24' : 'var(--text-muted)',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              Pressure
            </button>
          </div>

        </div>
      </div>

      {/* Chart Canvas */}
      <div style={{ width: '100%', height: '340px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={filteredData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="vibrationGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.35}/>
                <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="pressureGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.07)" vertical={false} />

            <XAxis
              dataKey="zaman"
              stroke="#64748B"
              tick={{ fill: '#94A3B8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
            />

            {(viewMode === 'combined' || viewMode === 'vibration') && (
              <YAxis
                yAxisId="left"
                orientation="left"
                stroke="#10B981"
                domain={[0, 'dataMax + 0.03']}
                tick={{ fill: '#34D399', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => v.toFixed(3)}
              />
            )}

            {(viewMode === 'combined' || viewMode === 'pressure') && (
              <YAxis
                yAxisId="right"
                orientation="right"
                stroke="#F59E0B"
                domain={[50, 'dataMax + 20']}
                tick={{ fill: '#FBBF24', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `${v.toFixed(0)} psi`}
              />
            )}

            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ paddingTop: '15px', fontSize: '0.8rem' }}
              formatter={(value) => <span style={{ color: '#E2E8F0', fontWeight: 500 }}>{value}</span>}
            />

            {/* Threshold line overlays */}
            {(viewMode === 'combined' || viewMode === 'vibration') && (
              <ReferenceLine yAxisId="left" y={0.07} stroke="#F43F5E" strokeDasharray="4 4" label={{ value: 'Vib Threshold (0.07)', fill: '#FB7185', fontSize: 10 }} />
            )}

            {(viewMode === 'combined' || viewMode === 'pressure') && (
              <Area
                type="monotone"
                dataKey="basinc"
                name="Pressure (PSI)"
                yAxisId={viewMode === 'pressure' ? 'right' : 'right'}
                stroke="#F59E0B"
                strokeWidth={2.5}
                fill="url(#pressureGrad)"
                dot={false}
                activeDot={{ r: 5, stroke: '#F59E0B', strokeWidth: 2, fill: '#090D16' }}
              />
            )}

            {(viewMode === 'combined' || viewMode === 'vibration') && (
              <Area
                type="monotone"
                dataKey="titresim"
                name="Vibration (mm/s)"
                yAxisId="left"
                stroke="#10B981"
                strokeWidth={2.5}
                fill="url(#vibrationGrad)"
                dot={false}
                activeDot={{ r: 5, stroke: '#10B981', strokeWidth: 2, fill: '#090D16' }}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
