import type { FC } from 'react';

interface RightTopBarProps {
  title: string;
  showJsonToggle?: boolean;
  jsonOpen?: boolean;
  onJsonToggle?: () => void;
}

export const RightTopBar: FC<RightTopBarProps> = ({
  title,
  showJsonToggle,
  jsonOpen,
  onJsonToggle,
}) => (
  <div
    style={{
      height: 48,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 20px',
      borderBottom: '1px solid var(--bd)',
      background: 'var(--surface-card)',
    }}
  >
    <span style={{ fontSize: 14, fontWeight: 600 }}>{title}</span>
    {showJsonToggle && (
      <button
        type="button"
        onClick={onJsonToggle}
        style={{
          padding: '8px 14px',
          fontFamily: 'var(--fd)',
          fontSize: 12,
          fontWeight: 500,
          background: jsonOpen ? 'var(--surface-hover)' : 'transparent',
          border: '1px solid var(--bd)',
          borderRadius: 'var(--radius-btn)',
          color: 'var(--tx)',
          cursor: 'pointer',
          transition: 'border-color 0.2s, background 0.2s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'var(--bd-strong)';
          e.currentTarget.style.background = 'var(--surface-hover)';
        }}
        onMouseLeave={(e) => {
          if (!jsonOpen) {
            e.currentTarget.style.borderColor = 'var(--bd)';
            e.currentTarget.style.background = 'transparent';
          }
        }}
      >
        {jsonOpen ? 'Hide JSON' : 'Show JSON'}
      </button>
    )}
  </div>
);
