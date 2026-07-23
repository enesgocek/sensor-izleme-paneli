import React, { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from 'recharts';
import { TrendingUp, Activity } from 'lucide-react';

const CustomCorporateTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: '#0F172A',
        border: '1px solid #334155',
        borderRadius: '8px',
        padding: '0.75rem 1rem',
        boxShadow: '0 4px 14px rgba(0, 0, 0, 0.4)'
      }}>
        <div style={{ fontSize: '0.72rem', color: '#94A3B8', fontFamily: 'JetBrains Mono', marginBottom: '0.4rem', borderBottom: '1px solid #334155', paddingBottom: '0.25rem' }}>
          Zaman: {label}
        </div>
        {payload.map((entry, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.2rem', fontSize: '0.78rem', marginTop: '0.25rem' }}>
            <span style={{ color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600 }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: entry.color }} />
              {entry.name}:
            </span>
            <span className="mono-text" style={{ fontWeight: 800, color: '#F8FAFC' }}>
              {entry.value} {entry.name.includes('Titreşim') ? 'mm/s' : 'PSI'}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function ExecutiveMinimalChart({ historyData }) {
  const [activeMetric, setActiveMetric] = useState('both'); // 'both', 'vibration', 'pressure'

  return (
    <div className="b2b-card" style={{ marginBottom: '1.75rem' }}>
      
      {/* Chart Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <TrendingUp size={20} color="#60A5FA" />
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#F8FAFC' }}>
              Fabrika Genel Sensör Gidişat Grafiği (Dinamik Çift Eksen)
            </h3>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.1rem' }}>
            Fabrikadaki 100 makinenin anlık Tepe (Pik) ve Ortalama Titreşim (mm/s) & Basınç (PSI) dalgalanma eğrisi
          </p>
        </div>

        {/* Corporate Metric Buttons */}
        <div style={{
          display: 'flex',
          background: 'rgba(0, 0, 0, 0.3)',
          padding: '0.2rem',
          borderRadius: '8px',
          border: '1px solid var(--border-color)'
        }}>
          {[
            { id: 'both', label: 'Tüm Trendler' },
            { id: 'vibration', label: 'Titreşim Seyri' },
            { id: 'pressure', label: 'Basınç Seyri' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveMetric(tab.id)}
              style={{
                padding: '0.3rem 0.7rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                borderRadius: '6px',
                border: 'none',
                background: activeMetric === tab.id ? 'rgba(59, 130, 246, 0.25)' : 'transparent',
                color: activeMetric === tab.id ? '#60A5FA' : 'var(--text-muted)',
                cursor: 'pointer',
                transition: 'all 0.15s'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dual Axis Adaptive Area & Line Chart */}
      <div style={{ width: '100%', height: '280px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={historyData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="vibB2bGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="pressB2bGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" vertical={false} />

            <XAxis
              dataKey="zaman"
              stroke="#64748B"
              tick={{ fill: '#94A3B8', fontSize: 10, fontFamily: 'JetBrains Mono' }}
              tickLine={false}
              axisLine={false}
            />

            {/* Left Y-Axis: Vibration (mm/s) */}
            {(activeMetric === 'both' || activeMetric === 'vibration') && (
              <YAxis
                yAxisId="left"
                orientation="left"
                stroke="#10B981"
                domain={['dataMin - 5', 'dataMax + 5']}
                tick={{ fill: '#34D399', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `${v} mm/s`}
              />
            )}

            {/* Right Y-Axis: Pressure (PSI) */}
            {(activeMetric === 'both' || activeMetric === 'pressure') && (
              <YAxis
                yAxisId="right"
                orientation="right"
                stroke="#F59E0B"
                domain={['dataMin - 10', 'dataMax + 10']}
                tick={{ fill: '#FBBF24', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `${v} psi`}
              />
            )}

            <Tooltip content={<CustomCorporateTooltip />} cursor={{ stroke: 'rgba(255, 255, 255, 0.15)', strokeWidth: 1, fill: 'transparent' }} />
            <Legend
              wrapperStyle={{ paddingTop: '10px', fontSize: '0.78rem' }}
              formatter={(value) => <span style={{ color: '#E2E8F0', fontWeight: 600 }}>{value}</span>}
            />

            {/* Vibration Metrics */}
            {(activeMetric === 'both' || activeMetric === 'vibration') && (
              <Line
                type="monotone"
                dataKey="maxTitresim"
                name="Tepe Titreşim (Max mm/s)"
                yAxisId="left"
                stroke="#EF4444"
                strokeWidth={2}
                dot={false}
                strokeDasharray="4 4"
              />
            )}

            {(activeMetric === 'both' || activeMetric === 'vibration') && (
              <Area
                type="monotone"
                dataKey="avgTitresim"
                name="Ortalama Titreşim (mm/s)"
                yAxisId="left"
                stroke="#10B981"
                strokeWidth={2.5}
                fill="url(#vibB2bGrad)"
                dot={false}
              />
            )}

            {/* Pressure Metrics */}
            {(activeMetric === 'both' || activeMetric === 'pressure') && (
              <Area
                type="monotone"
                dataKey="avgBasinc"
                name="Ortalama Basınç (PSI)"
                yAxisId="right"
                stroke="#F59E0B"
                strokeWidth={2.5}
                fill="url(#pressB2bGrad)"
                dot={false}
              />
            )}

            {(activeMetric === 'both' || activeMetric === 'pressure') && (
              <Line
                type="monotone"
                dataKey="maxBasinc"
                name="Tepe Basınç (Max PSI)"
                yAxisId="right"
                stroke="#3B82F6"
                strokeWidth={2}
                dot={false}
                strokeDasharray="4 4"
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
