import type { FC } from 'react';

export const PulsingDot: FC = () => (
  <span
    style={{
      display: 'inline-block',
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'var(--ac)',
      animation: 'pulse 1.5s ease-in-out infinite',
      marginRight: 6,
      verticalAlign: 'middle',
    }}
    aria-hidden
  />
);
