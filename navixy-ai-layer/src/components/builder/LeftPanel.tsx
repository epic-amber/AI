import type { FC, FormEvent } from 'react';
import type { ChatMessage } from '../../types';
import { ThinkingStep } from './ThinkingStep';
import { AiMessage } from './AiMessage';

interface LeftPanelProps {
  promptText: string;
  messages: ChatMessage[];
  thinkingSteps: string[];
  visibleSteps: number;
  phase: 'idle' | 'thinking' | 'done';
  isIot?: boolean;
  onFollowUp: (text: string) => void;
  followUpValue: string;
  onFollowUpChange: (v: string) => void;
  onBack?: () => void;
}

const IOT_PROMPTS = [
  'Add a new data source',
  'Add temperature threshold check',
  'Export to MQTT',
];

export const LeftPanel: FC<LeftPanelProps> = ({
  promptText,
  messages,
  thinkingSteps,
  visibleSteps,
  phase,
  isIot,
  onFollowUp,
  followUpValue,
  onFollowUpChange,
  onBack,
}) => {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (followUpValue.trim()) {
      onFollowUp(followUpValue.trim());
      onFollowUpChange('');
    }
  };

  return (
    <div
      style={{
        width: 340,
        borderRight: '1px solid var(--bd)',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--surface-card)',
        overflow: 'hidden',
      }}
    >
      {onBack && (
        <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--bd)' }}>
          <button
            type="button"
            onClick={onBack}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--ac)',
              fontFamily: 'var(--fd)',
              fontSize: 12,
              fontWeight: 500,
              cursor: 'pointer',
              padding: 0,
            }}
          >
            ← Back to Home
          </button>
        </div>
      )}
      <div style={{ padding: 16, borderBottom: '1px solid var(--bd)' }}>
        <div style={{ fontSize: 12, color: 'var(--tx-muted)', marginBottom: 6 }}>Prompt</div>
        <p style={{ fontSize: 14, color: 'var(--tx)', margin: 0, lineHeight: 1.4 }}>{promptText}</p>
      </div>

      {isIot && (
        <div style={{ padding: 12, borderBottom: '1px solid var(--bd)', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {IOT_PROMPTS.map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => onFollowUp(label)}
              style={{
                padding: '8px 12px',
                fontFamily: 'var(--fd)',
                fontSize: 12,
                background: 'var(--bg-secondary)',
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
                e.currentTarget.style.borderColor = 'var(--bd)';
                e.currentTarget.style.background = 'var(--bg-secondary)';
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <div style={{ flex: 1, overflow: 'auto', padding: 16 }}>
        {thinkingSteps.length > 0 && phase !== 'idle' && (
          <div style={{ marginBottom: 16 }}>
            {thinkingSteps.map((step, i) => (
              <ThinkingStep
                key={i}
                text={step}
                visible={i < visibleSteps}
                isLast={i === visibleSteps && phase === 'thinking'}
              />
            ))}
          </div>
        )}
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <div key={i} style={{ marginBottom: 12, textAlign: 'right' }}>
              <span style={{ fontSize: 12, color: 'var(--tx-muted)' }}>{m.text}</span>
            </div>
          ) : (
            <div key={i} style={{ marginBottom: 12 }}>
              <AiMessage text={m.text} />
            </div>
          )
        )}
      </div>

      <form onSubmit={handleSubmit} style={{ padding: 16, borderTop: '1px solid var(--bd)' }}>
        <input
          type="text"
          value={followUpValue}
          onChange={(e) => onFollowUpChange(e.target.value)}
          placeholder="Follow up…"
          style={{
            width: '100%',
            padding: '12px 14px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--bd)',
            borderRadius: 'var(--radius-input)',
            color: 'var(--tx)',
            fontFamily: 'var(--fd)',
            fontSize: 14,
            outline: 'none',
            transition: 'border-color 0.2s, box-shadow 0.2s',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'var(--ac-glow)';
            e.currentTarget.style.boxShadow = '0 0 0 3px var(--focus-ring)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'var(--bd)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        />
      </form>
    </div>
  );
};
