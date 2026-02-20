import type { FC } from 'react';
import type { Report } from '../../types';
import { HealthBadge } from '../ui/HealthBadge';
import { ReportKpiCell } from './ReportKpiCell';

interface ReportCardProps {
  report: Report;
  onClick: () => void;
}

export const ReportCard: FC<ReportCardProps> = ({ report, onClick }) => (
  <div
    role="button"
    tabIndex={0}
    onClick={onClick}
    onKeyDown={(e) => e.key === 'Enter' && onClick()}
    style={{
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-card)',
      border: '1px solid var(--bd)',
      borderLeft: `3px solid var(--${report.health}-text)`,
      cursor: 'pointer',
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
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: '16px',
        borderBottom: '1px solid var(--bd)',
      }}
    >
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{report.title}</div>
        <div style={{ fontSize: 12, color: 'var(--tx-muted)' }}>{report.subtitle}</div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <span
          style={{
            fontFamily: 'var(--fm)',
            fontSize: 12,
            textTransform: 'uppercase',
            color: 'var(--tx-muted)',
            border: '1px solid var(--bd)',
            padding: '4px 8px',
            borderRadius: 'var(--radius-btn)',
          }}
        >
          {report.type === 'ai_generated' ? 'AI' : 'AUTO'}
        </span>
        <HealthBadge health={report.health} />
      </div>
    </div>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        borderBottom: '1px solid var(--bd)',
      }}
    >
      {report.kpis.map((cell, i) => (
        <div
          key={cell.label}
          style={{
            borderRight: i % 2 === 0 ? '1px solid var(--bd)' : 'none',
            borderBottom: i < 2 ? '1px solid var(--bd)' : 'none',
          }}
        >
          <ReportKpiCell cell={cell} />
        </div>
      ))}
    </div>
    <div
      style={{
        padding: '14px 16px',
        background: 'var(--surface-hover)',
        display: 'flex',
        gap: 10,
        alignItems: 'flex-start',
      }}
    >
      <span style={{ color: 'var(--ac-glow)', fontSize: 14, flexShrink: 0 }}>⬡</span>
      <p style={{ fontSize: 12, color: 'var(--tx-secondary)', lineHeight: 1.55, margin: 0 }}>{report.insight}</p>
    </div>
  </div>
);
