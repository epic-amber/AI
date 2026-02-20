import type { FC } from 'react';
import type { KpiData } from '../../types';
import { BottomSheet } from '../layout/BottomSheet';
import { SparklineSVG } from '../ui/SparklineSVG';
import { KPI_AI_INSIGHTS } from '../../data/kpis';

interface KpiDetailSheetProps {
  open: boolean;
  kpi: KpiData | null;
  onClose: () => void;
  onAskAi: (text: string) => void;
}

const TREND_ICON: Record<string, string> = { up: '↗', down: '↘', flat: '—' };

export const KpiDetailSheet: FC<KpiDetailSheetProps> = ({ open, kpi, onClose, onAskAi }) => {
  if (!kpi) return null;
  const insight = KPI_AI_INSIGHTS[kpi.id] ?? 'Ask AI to get a tailored insight for this KPI.';

  return (
    <BottomSheet open={open} onClose={onClose}>
      <div style={{ paddingTop: 0 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 16, fontFamily: 'var(--fm)', fontSize: 12 }}>
          <span><strong>Current:</strong> {kpi.value}{kpi.unit}</span>
          <span style={{ color: 'var(--tx-muted)' }}>·</span>
          <span><strong>Target:</strong> {kpi.target}{kpi.unit}</span>
          <span style={{ color: 'var(--tx-muted)' }}>·</span>
          <span><strong>Delta:</strong> {kpi.delta}</span>
          <span style={{ color: 'var(--tx-muted)' }}>·</span>
          <span><strong>Trend:</strong> {TREND_ICON[kpi.trend]}</span>
        </div>
        <div style={{ marginBottom: 20 }}>
          <SparklineSVG data={kpi.sparkline} color={`var(--${kpi.health}-text)`} width={300} height={40} />
        </div>
        <div
          style={{
            background: 'var(--surface-hover)',
            border: '1px solid var(--bd)',
            borderRadius: 'var(--radius-card)',
            padding: 16,
            marginBottom: 20,
          }}
        >
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <span style={{ color: 'var(--ac-glow)', fontSize: 14 }}>⬡</span>
            <p style={{ fontSize: 14, color: 'var(--tx)', lineHeight: 1.55, margin: 0 }}>{insight}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => { onAskAi(`Explain ${kpi.name} and suggest actions`); onClose(); }}
          style={{
            width: '100%',
            padding: '12px 16px',
            background: 'var(--ac)',
            color: 'var(--tx)',
            border: 'none',
            borderRadius: 'var(--radius-btn)',
            fontFamily: 'var(--fd)',
            fontWeight: 600,
            fontSize: 14,
            cursor: 'pointer',
            transition: 'background 0.2s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--ac-hover)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--ac)'; }}
        >
          → Ask AI about this KPI
        </button>
      </div>
    </BottomSheet>
  );
};
