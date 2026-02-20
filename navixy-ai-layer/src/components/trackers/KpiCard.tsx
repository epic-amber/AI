import type { FC } from 'react';
import type { KpiData } from '../../types';
import { HealthBadge } from '../ui/HealthBadge';
import { SparklineSVG } from '../ui/SparklineSVG';
import { ProgressBar } from '../ui/ProgressBar';

interface KpiCardProps {
  kpi: KpiData;
  onClick: () => void;
}

const TREND_ICON: Record<string, { char: string; color: string }> = {
  up:   { char: '↗', color: 'var(--ac)' },
  down: { char: '↘', color: 'var(--danger)' },
  flat: { char: '—', color: 'var(--tx-muted)' },
};

export const KpiCard: FC<KpiCardProps> = ({ kpi, onClick }) => {
  const trend = TREND_ICON[kpi.trend] ?? TREND_ICON.flat;
  const lowerIsBetter = ['Overspeeding Events', 'Idle Time', 'Maintenance Due', 'Avg Trip Duration'].includes(kpi.name);
  const pct = kpi.target === 0
    ? (kpi.value === 0 ? 100 : 0)
    : lowerIsBetter
      ? Math.min(100, Math.round((kpi.target / (kpi.value || 1)) * 100))
      : Math.min(100, Math.round((kpi.value / kpi.target) * 100));
  const pctStr = `${pct}%`;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      style={{
        background: 'var(--surface-card)',
        borderRadius: 'var(--radius-card)',
        border: '1px solid var(--bd)',
        padding: '16px',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.2s',
        boxShadow: 'var(--shadow-card)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--bd-strong)';
        e.currentTarget.style.background = 'var(--surface-hover)';
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--bd)';
        e.currentTarget.style.background = 'var(--surface-card)';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--shadow-card)';
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: `var(--${kpi.health}-text)`,
        }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontFamily: 'var(--fm)', fontSize: 12, textTransform: 'uppercase', color: 'var(--tx-muted)' }}>
          {kpi.name}
        </span>
        <HealthBadge health={kpi.health} />
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 10 }}>
        <span style={{ fontFamily: 'var(--fm)', fontSize: 22, fontWeight: 600 }}>{kpi.value}{kpi.unit}</span>
        <span style={{ fontFamily: 'var(--fm)', fontSize: 12, color: 'var(--tx-muted)' }}>{kpi.unit}</span>
        <span style={{ color: trend.color, fontFamily: 'var(--fm)', fontSize: 12 }}>{trend.char}</span>
        <span style={{ fontFamily: 'var(--fm)', fontSize: 12, color: 'var(--tx-muted)' }}>{kpi.delta}</span>
      </div>
      <div style={{ marginBottom: 10 }}>
        <SparklineSVG data={kpi.sparkline} color={`var(--${kpi.health}-text)`} width={80} height={28} />
      </div>
      <div style={{ marginBottom: 10 }}>
        <ProgressBar value={kpi.value} target={kpi.target} health={kpi.health} invert={lowerIsBetter} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ fontFamily: 'var(--fm)', fontSize: 12, color: 'var(--tx-muted)' }}>
          Target: {kpi.target}{kpi.unit}
        </span>
        <span style={{ fontFamily: 'var(--fm)', fontSize: 12, fontWeight: 600 }}>{pctStr}</span>
      </div>
      <p style={{ fontSize: 12, color: 'var(--tx-muted)', lineHeight: 1.4, margin: 0 }}>{kpi.desc}</p>
    </div>
  );
};
