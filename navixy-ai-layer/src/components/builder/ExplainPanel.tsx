import type { FC } from 'react';

interface ExplainPanelProps {
  title: string;
  explain: string;
}

export const ExplainPanel: FC<ExplainPanelProps> = ({ title, explain }) => (
  <div
    style={{
      margin: 16,
      padding: 16,
      background: 'var(--surface-card)',
      border: '1px solid var(--bd)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-card)',
    }}
  >
    <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>{title}</h3>
    <p style={{ fontSize: 12, color: 'var(--tx-secondary)', lineHeight: 1.5, margin: 0 }}>{explain}</p>
  </div>
);
