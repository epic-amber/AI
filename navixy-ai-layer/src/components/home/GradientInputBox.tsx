import type { FC, FormEvent } from 'react';

interface GradientInputBoxProps {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  placeholder?: string;
}

export const GradientInputBox: FC<GradientInputBoxProps> = ({
  value,
  onChange,
  onSubmit,
  placeholder = 'Ask anything about your fleet…',
}) => {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: 480 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          background: 'var(--surface-card)',
          borderRadius: 'var(--radius-card)',
          border: '1px solid var(--bd)',
          boxShadow: 'var(--shadow-card)',
          overflow: 'hidden',
          transition: 'border-color 0.2s, box-shadow 0.2s',
        }}
        className="input-wrapper"
      >
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            padding: '14px 18px',
            color: 'var(--tx)',
            fontFamily: 'var(--fd)',
            fontSize: 14,
            outline: 'none',
            minWidth: 0,
          }}
          onFocus={(e) => {
            e.currentTarget.closest('.input-wrapper')?.classList.add('focused');
          }}
          onBlur={(e) => {
            e.currentTarget.closest('.input-wrapper')?.classList.remove('focused');
          }}
        />
        <button
          type="submit"
          style={{
            padding: '12px 20px',
            margin: 6,
            background: 'var(--ac)',
            color: '#F1F5FF',
            border: 'none',
            borderRadius: 'var(--radius-btn)',
            fontFamily: 'var(--fd)',
            fontWeight: 600,
            fontSize: 14,
            cursor: 'pointer',
            transition: 'background 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--ac-hover)';
            e.currentTarget.style.boxShadow = '0 0 0 3px var(--focus-ring)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'var(--ac)';
            e.currentTarget.style.boxShadow = 'none';
          }}
          onFocus={(e) => {
            e.currentTarget.style.boxShadow = '0 0 0 3px var(--focus-ring)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          Ask
        </button>
      </div>
      <style>{`
        .input-wrapper.focused {
          border-color: var(--ac-glow);
          box-shadow: 0 0 0 3px var(--focus-ring);
        }
      `}</style>
    </form>
  );
};
