import type { FC } from 'react';
import type { IoTFlow, IoTNode, IoTEdge } from '../../types';
import { NodeCard } from './NodeCard';
import { EdgeConnector } from './EdgeConnector';
import { ExplainPanel } from './ExplainPanel';
import { JsonPanel } from './JsonPanel';
import { NODE_TYPE_META } from '../../data/iotFlows';

interface FlowCanvasProps {
  flow: IoTFlow;
  selectedNode: IoTNode | null;
  jsonOpen: boolean;
  onSelectNode: (node: IoTNode | null) => void;
}

function getEdgeBetween(fromId: number, toId: number, edges: IoTEdge[]): IoTEdge | undefined {
  return edges.find((e) => e.from === fromId && e.to === toId);
}

export const FlowCanvas: FC<FlowCanvasProps> = ({
  flow,
  selectedNode,
  jsonOpen,
  onSelectNode,
}) => {
  const orderedNodes = [...flow.nodes].sort((a, b) => a.id - b.id);

  return (
    <div
      style={{
        flex: 1,
        overflow: 'auto',
        position: 'relative',
        backgroundImage: `
          linear-gradient(var(--bd) 1px, transparent 1px),
          linear-gradient(90deg, var(--bd) 1px, transparent 1px)
        `,
        backgroundSize: '32px 32px',
      }}
    >
      <div style={{ padding: 24 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 0,
            marginBottom: 24,
          }}
        >
          {orderedNodes.map((node, idx) => (
            <div key={node.id} style={{ display: 'flex', alignItems: 'center' }}>
              <NodeCard
                node={node}
                selected={selectedNode?.id === node.id}
                onClick={() => onSelectNode(selectedNode?.id === node.id ? null : node)}
              />
              {idx < orderedNodes.length - 1 && (
                <EdgeConnector
                  edge={
                    getEdgeBetween(node.id, orderedNodes[idx + 1]!.id, flow.edges) ?? {
                      from: node.id,
                      to: orderedNodes[idx + 1]!.id,
                      type: 'default',
                    }
                  }
                />
              )}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
          {Object.entries(NODE_TYPE_META).map(([type, meta]) => (
            <div
              key={type}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontFamily: 'var(--fm)',
                fontSize: 12,
                color: 'var(--tx-muted)',
              }}
            >
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 4,
                  background: meta.color,
                }}
              />
              {meta.label}
            </div>
          ))}
        </div>

        {selectedNode && !jsonOpen && (
          <ExplainPanel title={selectedNode.title} explain={selectedNode.explain} />
        )}
        {selectedNode && jsonOpen && <JsonPanel data={selectedNode.data} />}
      </div>
    </div>
  );
};
