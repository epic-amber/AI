import type { FC } from 'react';
import type { ChipId } from '../types';
import { GradientInputBox } from '../components/home/GradientInputBox';
import { CapabilityChip } from '../components/home/CapabilityChip';
import { CHIPS } from '../data/chips';

interface HomeScreenProps {
  text: string;
  onTextChange: (v: string) => void;
  onSubmit: (payload: { chipId?: ChipId; text: string }) => void;
}

export const HomeScreen: FC<HomeScreenProps> = ({ text, onTextChange, onSubmit }) => (
  <div
    style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 0,
      padding: '32px 24px',
      position: 'relative',
      zIndex: 1,
    }}
  >
    <div style={{ textAlign: 'center', marginBottom: 32 }}>
      <h1 style={{ fontSize: 48, fontWeight: 600, marginBottom: 12, lineHeight: 1.15 }}>
        <span
          style={{
            background: 'linear-gradient(135deg, var(--ac-glow), var(--ac))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Fleet intelligence,
        </span>
        <br />
        <span style={{ color: 'var(--tx)' }}>one question away</span>
      </h1>
      <p style={{ fontSize: 14, color: 'var(--tx-muted)', maxWidth: 400, margin: '0 auto', lineHeight: 1.5 }}>
        Ask about anomalies, predictions, reports, or build IoT flows. Powered by Navixy + AI.
      </p>
    </div>

    <div style={{ width: '100%', maxWidth: 560, marginBottom: 28 }}>
      <GradientInputBox
        value={text}
        onChange={onTextChange}
        onSubmit={() => onSubmit({ text })}
      />
    </div>

    <div style={{ width: '100%', maxWidth: 560 }}>
      <div style={{ fontFamily: 'var(--fd)', fontSize: 12, color: 'var(--tx-muted)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        Or try a capability
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 12,
        }}
      >
        {CHIPS.map((chip) => (
          <CapabilityChip
            key={chip.id}
            chip={chip}
            onClick={() => onSubmit({ chipId: chip.id, text: chip.hint })}
          />
        ))}
      </div>
    </div>

    <p style={{ marginTop: 32, fontSize: 12, color: 'var(--tx-muted)', lineHeight: 1.4 }}>
      Data stays in your Navixy account. AI runs on your prompts only.
    </p>
  </div>
);
