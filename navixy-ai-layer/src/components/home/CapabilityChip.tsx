import type { FC } from 'react';
import type { Chip } from '../../types';

interface CapabilityChipProps {
  chip: Chip;
  onClick: () => void;
}

export const CapabilityChip: FC<CapabilityChipProps> = ({ chip, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 6,
      padding: '14px 16px',
      background: 'var(--surface-card)',
      border: '1px solid var(--bd)',
      borderRadius: 'var(--radius-card)',
      cursor: 'pointer',
      textAlign: 'left',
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
    <span style={{ fontSize: 18, color: 'var(--ac-glow)' }}>{chip.icon}</span>
    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--tx)' }}>{chip.label}</span>
    <span style={{ fontSize: 12, color: 'var(--tx-muted)', lineHeight: 1.4 }}>{chip.hint}</span>
  </button>
);
