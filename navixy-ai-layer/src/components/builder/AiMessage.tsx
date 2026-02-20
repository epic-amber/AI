import type { FC } from 'react';

interface AiMessageProps {
  text: string;
}

export const AiMessage: FC<AiMessageProps> = ({ text }) => (
  <div
    style={{
      padding: 14,
      background: 'var(--surface-card)',
      border: '1px solid var(--bd)',
      borderRadius: 'var(--radius-card)',
      fontFamily: 'var(--fd)',
      fontSize: 14,
      lineHeight: 1.5,
      color: 'var(--tx)',
    }}
  >
    {text}
  </div>
);
