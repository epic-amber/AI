import type { FC } from 'react';
import type { Health } from '../../types';

const LABELS: Record<Health, string> = {
  healthy: 'HEALTHY',
  warning: 'WARNING',
  critical: 'CRITICAL',
};

interface HealthBadgeProps {
  health: Health;
  label?: string;
}

export const HealthBadge: FC<HealthBadgeProps> = ({ health, label }) => (
  <span
    style={{
      color: `var(--${health}-text)`,
      background: `var(--${health}-bg)`,
      border: `1px solid var(--${health}-border)`,
      fontFamily: 'var(--fm)',
      fontSize: 12,
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      padding: '4px 8px',
      borderRadius: 'var(--radius-btn)',
    }}
  >
    {label ?? LABELS[health]}
  </span>
);
