export type Health = 'healthy' | 'warning' | 'critical';
export type Trend = 'up' | 'down' | 'flat';
export type TabId = 'home' | 'trackers' | 'reports';
export type ChipId = 'anomaly' | 'predict' | 'narrative' | 'iot' | 'dispatch' | 'sim';
export type IoTFlowId = 'temp_engine' | 'speed_geofence' | 'fuel_anomaly';
export type NodeType = 'data_source' | 'initiate_attributes' | 'logic' | 'action' | 'output_endpoint';
export type EdgeType = 'default' | 'then_edge' | 'else_edge';
export type ReportType = 'automated' | 'ai_generated';
export type PeriodId = 'week' | 'month' | 'last30' | 'custom';

export interface KpiData {
  id: number;
  name: string;
  value: number;
  unit: string;
  target: number;
  trend: Trend;
  health: Health;
  delta: string;
  desc: string;
  sparkline: number[]; // 7 values
}

export interface AlertItem {
  id: number;
  kpi: string;
  health: Health;
  msg: string;
  visible: boolean;
}

export interface ReportKpi {
  label: string;
  value: string;
  delta: string;
  health: Health;
}

export interface Report {
  id: string;
  title: string;
  subtitle: string;
  type: ReportType;
  health: Health;
  kpis: ReportKpi[];
  insight: string;
  analysis: string; // full text for detail sheet
}

export interface IoTNode {
  id: number;
  type: NodeType;
  title: string;
  data: Record<string, unknown>;
  explain: string;
}

export interface IoTEdge {
  from: number;
  to: number;
  type: EdgeType;
}

export interface IoTFlow {
  id: IoTFlowId;
  title: string;
  description: string;
  nodes: IoTNode[];
  edges: IoTEdge[];
}

export interface ChatMessage {
  role: 'user' | 'ai';
  text: string;
}

export interface Chip {
  id: ChipId;
  icon: string;
  label: string;
  hint: string;
  isIot?: boolean;
}
