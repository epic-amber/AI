import type { FC } from 'react';

interface ThinkingStepProps {
  text: string;
  visible: boolean;
  isLast?: boolean;
}

export const ThinkingStep: FC<ThinkingStepProps> = ({ text, visible, isLast }) => (
  <div
    style={{
      padding: '10px 14px',
      marginBottom: 8,
      background: visible ? 'rgba(96, 165, 250, 0.1)' : 'transparent',
      borderLeft: visible ? '3px solid var(--ac)' : '3px solid transparent',
      borderRadius: 'var(--radius-btn)',
      fontFamily: 'var(--fd)',
      fontSize: 12,
      color: visible ? 'var(--tx)' : 'var(--tx-muted)',
      opacity: visible ? 1 : 0.6,
      transition: 'all 0.2s ease',
    }}
  >
    {visible ? text : (isLast ? '…' : '')}
  </div>
);
