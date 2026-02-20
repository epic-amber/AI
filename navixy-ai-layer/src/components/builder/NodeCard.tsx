import type { FC } from 'react';
import type { IoTNode } from '../../types';
import { NODE_TYPE_META } from '../../data/iotFlows';

interface NodeCardProps {
  node: IoTNode;
  selected: boolean;
  onClick: () => void;
}

function formatDataValue(v: unknown): string {
  if (v === null || v === undefined) return '—';
  const s = typeof v === 'object' ? JSON.stringify(v) : String(v);
  return s.length > 28 ? s.slice(0, 25) + '…' : s;
}

export const NodeCard: FC<NodeCardProps> = ({ node, selected, onClick }) => {
  const meta = NODE_TYPE_META[node.type] ?? { color: '#64748b', icon: '?', label: node.type };
  const dataEntries = Object.entries(node.data).slice(0, 3);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      style={{
        width: 176,
        background: 'var(--surface-card)',
        border: `1px solid ${selected ? 'var(--ac)' : 'var(--bd)'}`,
        borderRadius: 'var(--radius-card)',
        overflow: 'hidden',
        cursor: 'pointer',
        boxShadow: selected ? '0 0 0 2px var(--focus-ring), var(--shadow-card-hover)' : 'var(--shadow-card)',
        animation: 'fadeUp 0.4s ease both',
        transition: 'border-color 0.2s, box-shadow 0.2s',
      }}
    >
      <div
        style={{
          padding: '12px',
          borderBottom: '1px solid var(--bd)',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span
          style={{
            width: 28,
            height: 28,
            borderRadius: 'var(--radius-btn)',
            background: meta.color,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          {meta.icon}
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--fm)', fontSize: 12, textTransform: 'uppercase', color: meta.color, letterSpacing: '0.03em' }}>
            {meta.label}
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {node.title}
          </div>
        </div>
      </div>
      <div style={{ padding: '10px 12px' }}>
        {dataEntries.map(([key, val]) => (
          <div
            key={key}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 8,
              marginBottom: 6,
              fontFamily: 'var(--fm)',
              fontSize: 12,
            }}
          >
            <span style={{ color: 'var(--tx-muted)', textTransform: 'uppercase' }}>{key}</span>
            <span style={{ color: 'var(--tx)', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 120 }}>
              {formatDataValue(val)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
