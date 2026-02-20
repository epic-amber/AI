import type { FC } from 'react';
import type { PeriodId } from '../../types';

interface PeriodTabsProps {
  value: PeriodId;
  onChange: (id: PeriodId) => void;
}

const PERIODS: { id: PeriodId; label: string }[] = [
  { id: 'week', label: 'Week' },
  { id: 'month', label: 'Month' },
  { id: 'last30', label: 'Last 30' },
  { id: 'custom', label: 'Custom' },
];

export const PeriodTabs: FC<PeriodTabsProps> = ({ value, onChange }) => (
  <div style={{ display: 'flex', gap: 8 }}>
    {PERIODS.map((p) => {
      const active = value === p.id;
      return (
        <button
          key={p.id}
          type="button"
          onClick={() => onChange(p.id)}
          style={{
            padding: '8px 14px',
            borderRadius: 'var(--radius-btn)',
            border: '1px solid ' + (active ? 'var(--bd-strong)' : 'var(--bd)'),
            background: active ? 'var(--surface-hover)' : 'transparent',
            color: active ? 'var(--tx)' : 'var(--tx-muted)',
            fontFamily: 'var(--fd)',
            fontSize: 12,
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          {p.label}
        </button>
      );
    })}
  </div>
);
