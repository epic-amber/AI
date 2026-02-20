import { useEffect, useState } from 'react';
import type { FC } from 'react';
import type { ChipId } from '../types';
import { useAiThinking } from '../hooks/useAiThinking';
import { IOT_FLOWS } from '../data/iotFlows';
import { LeftPanel } from '../components/builder/LeftPanel';
import { RightTopBar } from '../components/builder/RightTopBar';
import { FlowCanvas } from '../components/builder/FlowCanvas';
import type { IoTFlow, IoTNode } from '../types';

interface BuilderScreenProps {
  chipId: ChipId;
  initialText: string;
  onBack: () => void;
  onAskAi: (text: string) => void;
}

const BUILDER_CONTENT: Record<
  ChipId,
  { steps: string[]; answer: string; flowId?: keyof typeof IOT_FLOWS; title: string }
> = {
  anomaly: {
    title: 'Anomaly Explainer',
    steps: [
      'Loading fleet fuel data for the selected period',
      'Identifying statistical outliers in daily consumption',
      'Correlating with route and vehicle metadata',
      'Generating natural-language explanation',
    ],
    answer:
      'Fuel costs spiked 34% on Tuesday primarily due to TRK-023: 2.4 hours of idle time at Zone B loading dock (14:00–17:00) and an unplanned 18 km detour on Route C due to roadwork. Idle alone added ~48 L above plan. Recommendation: adjust dock scheduling and consider Route D alternate to save an estimated $180/month for that vehicle.',
  },
  predict: {
    title: 'Predictive Maintenance',
    steps: [
      'Pulling service history and odometer readings',
      'Running wear models per vehicle',
      'Ranking by risk and due date',
      'Formatting 30-day forecast',
    ],
    answer:
      'Next 30 days: TRK-023 (brake system) and VAN-047 (oil change) are overdue — schedule immediately. CAR-112 is next in line in ~3,200 km. No other vehicles show elevated risk. Depot #3 has 2 free bays Monday 08:00–14:00.',
  },
  narrative: {
    title: 'Fleet Story',
    steps: [
      'Aggregating weekly KPIs and events',
      'Building narrative structure',
      'Writing plain-language summary',
    ],
    answer:
      'This week the fleet covered 2,841 km (12% up). On-time delivery held at 94%. Fuel use rose 4% driven by TRK-023 idle at Zone B. No safety incidents. Top priority: schedule TRK-023 maintenance and a coaching session for V. Cole (4 of 12 speed violations).',
  },
  iot: {
    title: 'IoT Flow Builder',
    flowId: 'temp_engine',
    steps: [
      'Parsing intent: temperature threshold + engine block',
      'Selecting data source and attribute nodes',
      'Adding logic condition temp_celsius > 75',
      'Attaching engine_block action and Navixy output',
    ],
    answer:
      'I\'ve built a flow that monitors cargo temperature from your refrigerator trucks (devices #12345, #67890). When temperature exceeds 75°C, it sends a reliable engine block command and disables the cooling relay. Normal readings are sent back to Navixy as custom sensors. You can edit nodes in the canvas.',
  },
  dispatch: {
    title: 'Smart Dispatch',
    steps: [
      'Loading driver and job history',
      'Computing compatibility scores',
      'Optimizing assignment for distance and preference',
    ],
    answer:
      'Suggested assignment: Route A → A. Miller, Route B → R. Evans, Route C → TRK-001 (V. Cole off highway after 18:00). This maximizes on-time score and minimizes detours. One reassignment from TRK-001 to VAN-088 would bring fleet utilization to 83%.',
  },
  sim: {
    title: 'What-if Simulation',
    steps: [
      'Taking current utilization and trip distribution',
      'Simulating removal of 2 vehicles',
      'Estimating impact on coverage and on-time rate',
    ],
    answer:
      'Removing 2 vehicles (e.g. VAN-088 and CAR-112) would drop weekly coverage by ~28% and likely push on-time delivery to ~88% without route consolidation. To maintain service: consolidate 3 routes into 2 and extend driver hours on TRK-001 and TRK-023. Idle and fuel metrics would improve; utilization would rise to ~92%.',
  },
};

export const BuilderScreen: FC<BuilderScreenProps> = ({
  chipId,
  initialText,
  onBack,
}) => {
  const thinking = useAiThinking();
  const content = BUILDER_CONTENT[chipId];
  const isIot = content.flowId != null;
  const flow: IoTFlow | null = content.flowId ? IOT_FLOWS[content.flowId] ?? null : null;

  const [selectedNode, setSelectedNode] = useState<IoTNode | null>(null);
  const [jsonOpen, setJsonOpen] = useState(false);
  const [followUpValue, setFollowUpValue] = useState('');

  useEffect(() => {
    thinking.run(initialText, content.steps, content.answer);
  }, [chipId, initialText]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        height: 'calc(100vh - 54px)',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <LeftPanel
        promptText={initialText}
        messages={thinking.messages}
        thinkingSteps={thinking.thinkingSteps}
        visibleSteps={thinking.visibleSteps}
        phase={thinking.phase}
        isIot={isIot}
        onFollowUp={thinking.addFollowUp}
        followUpValue={followUpValue}
        onFollowUpChange={setFollowUpValue}
        onBack={onBack}
      />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <RightTopBar
          title={content.title}
          showJsonToggle={isIot}
          jsonOpen={jsonOpen}
          onJsonToggle={() => setJsonOpen((v) => !v)}
        />
        {isIot && flow ? (
          <FlowCanvas
            flow={flow}
            selectedNode={selectedNode}
            jsonOpen={jsonOpen}
            onSelectNode={setSelectedNode}
          />
        ) : (
          <div
            style={{
              flex: 1,
              overflow: 'auto',
              padding: 24,
              background: 'var(--bg-secondary)',
            }}
          >
            {thinking.phase === 'done' && thinking.messages.length > 0 && (
              <div
                style={{
                  padding: 16,
                  background: 'var(--surface-card)',
                  border: '1px solid var(--bd)',
                  borderRadius: 'var(--radius-card)',
                  fontSize: 14,
                  lineHeight: 1.5,
                  color: 'var(--tx)',
                }}
              >
                {thinking.messages.find((m) => m.role === 'ai')?.text}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
