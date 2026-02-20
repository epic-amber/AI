import type { FC } from 'react';
import type { Health } from '../../types';

interface ProgressBarProps {
  value: number;
  target: number;
  health: Health;
  /** When true, fill = min(100, (target/value)*100) for "lower is better" KPIs */
  invert?: boolean;
}

export const ProgressBar: FC<ProgressBarProps> = ({ value, target, health, invert }) => {
  const pct = target === 0
    ? (value === 0 ? 100 : 0)
    : invert
      ? Math.min(100, Math.round((target / (value || 1)) * 100))
      : Math.min(100, Math.round((value / target) * 100));
  return (
    <div
      style={{
        height: 3,
        background: 'var(--bd)',
        borderRadius: 2,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: '100%',
          background: `var(--${health}-text)`,
          borderRadius: 2,
          transition: 'width 0.6s ease',
        }}
      />
    </div>
  );
};
