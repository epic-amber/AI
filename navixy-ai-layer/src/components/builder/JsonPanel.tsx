import type { FC } from 'react';

interface JsonPanelProps {
  data: Record<string, unknown>;
}

function colorizeValue(rest: string): { color: string; text: string } {
  const t = rest.trim();
  if (t === 'true' || t === 'false') return { color: 'var(--ac-glow)', text: t };
  if (/^-?\d+\.?\d*$/.test(t)) return { color: 'var(--warning)', text: t };
  if (t.startsWith('"')) return { color: 'var(--danger)', text: t };
  return { color: 'var(--tx)', text: rest };
}

export const JsonPanel: FC<JsonPanelProps> = ({ data }) => {
  const str = JSON.stringify(data, null, 2);
  const lines = str.split('\n').map((line, i) => {
    const keyMatch = line.match(/^(\s*)"([^"]+)":\s*(.*)$/);
    if (keyMatch) {
      const [, indent, k, rest] = keyMatch;
      const value = colorizeValue(rest ?? '');
      return (
        <div key={i} style={{ fontFamily: 'var(--fm)', fontSize: 12 }}>
          {indent}
          <span style={{ color: 'var(--ac)' }}>"{k}"</span>
          {': '}
          <span style={{ color: value.color }}>{value.text}</span>
        </div>
      );
    }
    return (
      <div key={i} style={{ fontFamily: 'var(--fm)', fontSize: 12, color: 'var(--tx)' }}>
        {line}
      </div>
    );
  });

  return (
    <div
      style={{
        margin: 16,
        padding: 16,
        background: 'var(--bg-secondary)',
        border: '1px solid var(--bd)',
        borderRadius: 'var(--radius-card)',
        overflow: 'auto',
      }}
    >
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{lines}</pre>
    </div>
  );
};
