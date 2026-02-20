import type { FC } from 'react';
import type { AlertItem } from '../../types';
import { HealthBadge } from '../ui/HealthBadge';

interface AlertBannerProps {
  alert: AlertItem;
  onDismiss: (id: number) => void;
}

export const AlertBanner: FC<AlertBannerProps> = ({ alert, onDismiss }) => {
  const icon = alert.health === 'critical' ? '↘' : '↗';
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        borderRadius: 'var(--radius-card)',
        border: `1px solid var(--${alert.health}-border)`,
        background: `var(--${alert.health}-bg)`,
        animation: 'fadeUp 0.3s ease',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 }}>
        <span style={{ color: `var(--${alert.health}-text)`, fontSize: 14 }}>{icon}</span>
        <span style={{ fontSize: 14, fontWeight: 600, flexShrink: 0 }}>{alert.kpi}</span>
        <HealthBadge health={alert.health} />
        <span style={{ fontSize: 12, color: 'var(--tx-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {alert.msg}
        </span>
      </div>
      <button
        type="button"
        onClick={() => onDismiss(alert.id)}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--tx)',
          opacity: 0.6,
          cursor: 'pointer',
          padding: 4,
          marginLeft: 8,
          fontSize: 14,
        }}
        onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; }}
        onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.6'; }}
        aria-label="Dismiss"
      >
        ✕
      </button>
    </div>
  );
};
