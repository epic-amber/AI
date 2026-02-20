import type { FC } from 'react';
import type { IoTEdge } from '../../types';

interface EdgeConnectorProps {
  edge: IoTEdge;
}

const EDGE_STYLE: Record<string, { line: string; label?: string; labelColor?: string }> = {
  default:   { line: 'var(--bd)' },
  then_edge: { line: 'rgba(34, 197, 94, 0.5)', label: 'THEN', labelColor: 'var(--success)' },
  else_edge: { line: 'rgba(239, 68, 68, 0.4)', label: 'ELSE', labelColor: 'var(--danger)' },
};

export const EdgeConnector: FC<EdgeConnectorProps> = ({ edge }) => {
  const style = EDGE_STYLE[edge.type] ?? EDGE_STYLE.default;
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        width: 48,
        flexShrink: 0,
      }}
    >
      {style.label && (
        <span
          style={{
            position: 'absolute',
            top: -14,
            left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: 'var(--fm)',
            fontSize: 12,
            color: style.labelColor,
            whiteSpace: 'nowrap',
          }}
        >
          {style.label}
        </span>
      )}
      <div
        style={{
          width: 48,
          height: 2,
          background: style.line,
        }}
      />
      <div
        style={{
          width: 0,
          height: 0,
          borderTop: '4px solid transparent',
          borderBottom: '4px solid transparent',
          borderLeft: `6px solid ${style.line}`,
          marginLeft: -2,
        }}
      />
    </div>
  );
};
