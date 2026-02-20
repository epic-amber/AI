import type { KpiData, AlertItem } from '../types';

export const KPI_DATA: KpiData[] = [
  { id: 1, name: 'Fleet Utilization',    value: 78,  unit: '%',      target: 85,  trend: 'up',   health: 'warning',  delta: '+3%',   desc: 'Active drive time vs total available',            sparkline: [70,72,74,75,76,77,78] },
  { id: 2, name: 'Avg Fuel Efficiency',  value: 8.4, unit: 'L/100',  target: 9.0, trend: 'up',   health: 'healthy',  delta: '−8%',   desc: 'Fleet average vs last month baseline',            sparkline: [9.2,9.0,8.9,8.7,8.6,8.5,8.4] },
  { id: 3, name: 'On-Time Delivery',     value: 94,  unit: '%',      target: 95,  trend: 'flat', health: 'warning',  delta: '0%',    desc: 'Trips completed within scheduled window',         sparkline: [96,95,94,94,93,94,94] },
  { id: 4, name: 'Overspeeding Events',  value: 12,  unit: 'events', target: 0,   trend: 'down', health: 'critical', delta: '+4',    desc: 'Speed violations across fleet this week',         sparkline: [4,5,7,9,10,11,12] },
  { id: 5, name: 'Avg Trip Duration',    value: 3.2, unit: 'hrs',    target: 3.0, trend: 'down', health: 'warning',  delta: '+0.2',  desc: 'Mean time per completed trip',                    sparkline: [2.8,2.9,3.0,3.1,3.2,3.1,3.2] },
  { id: 6, name: 'Idle Time',            value: 18,  unit: '%',      target: 10,  trend: 'down', health: 'critical', delta: '+5%',   desc: 'Engine idle as % of total engine-on time',        sparkline: [10,11,12,14,15,17,18] },
  { id: 7, name: 'Active Vehicles',      value: 4,   unit: '/5',     target: 5,   trend: 'flat', health: 'warning',  delta: '−1',    desc: 'Vehicles in active service today',                sparkline: [5,5,5,4,5,4,4] },
  { id: 8, name: 'Maintenance Due',      value: 2,   unit: 'units',  target: 0,   trend: 'down', health: 'critical', delta: '+2',    desc: 'Vehicles requiring immediate service',            sparkline: [0,0,0,1,1,2,2] },
  { id: 9, name: 'Driver Score Avg',     value: 82,  unit: 'pts',    target: 90,  trend: 'up',   health: 'warning',  delta: '+6',    desc: 'Composite safety score across all drivers',       sparkline: [74,76,77,79,80,81,82] },
];

export const INITIAL_ALERTS: AlertItem[] = [
  { id: 1, kpi: 'Overspeeding Events', health: 'critical', msg: 'Current value 12 is above target 0 — 4 new events since yesterday',   visible: true },
  { id: 2, kpi: 'Idle Time',           health: 'critical', msg: 'Current 18% is above target 10% — TRK-023 accounts for 40% of idle',  visible: true },
  { id: 3, kpi: 'Maintenance Due',     health: 'critical', msg: 'TRK-023 and VAN-047 require immediate service',                        visible: true },
  { id: 4, kpi: 'Fleet Utilization',   health: 'warning',  msg: 'Current 78% is below target 85% — VAN-088 underutilized',             visible: true },
  { id: 5, kpi: 'On-Time Delivery',    health: 'warning',  msg: 'Current 94% is 1pp below target — Route B lagging',                   visible: true },
];

export const KPI_AI_INSIGHTS: Record<number, string> = {
  4: 'V. Cole is responsible for 8 of 12 events this week. All concentrated on highway segments between 18:00–21:00. Recommend restricting his highway access after 18:00 and scheduling a coaching session.',
  6: 'TRK-023 drives 40% of this metric. Idle events concentrate at Zone B loading dock between 14:00–17:00. Adjusting dock scheduling could drop fleet idle to ~11% — near target.',
  8: 'TRK-023 brake system is overdue by 3 weeks. VAN-047 oil change is 1,200km overdue. Depot #3 has 2 free bays tomorrow morning — schedule both.',
  1: 'VAN-088 completed only 2 trips this week vs fleet average of 4.8. Driver schedule conflict identified. Reassigning one route from TRK-001 would bring utilization to 83%.',
  9: 'Score improvement driven by A. Miller (+8pts) and R. Evans (+4pts). V. Cole pulled the average down by −9pts. Fleet would hit target of 90 if V. Cole returns to baseline.',
};
