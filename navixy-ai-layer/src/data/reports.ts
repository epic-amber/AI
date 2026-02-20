import type { Report } from '../types';

export const REPORTS: Report[] = [
  {
    id: 'weekly_ops',
    title: 'Weekly Operations Summary',
    subtitle: 'Feb 10 – Feb 16, 2026',
    type: 'automated',
    health: 'warning',
    kpis: [
      { label: 'Fleet Coverage',  value: '2,841 km', delta: '+12%',   health: 'healthy'  },
      { label: 'Fuel Consumed',   value: '312 L',    delta: '+4%',    health: 'warning'  },
      { label: 'Incidents',       value: '0',        delta: '—',      health: 'healthy'  },
      { label: 'On-Time Rate',    value: '94%',      delta: '0%',     health: 'warning'  },
    ],
    insight: 'Solid operational week. Fuel up slightly due to TRK-023 idle time. Address overspeeding before next cycle.',
    analysis: 'Fleet covered 2,841km across 5 vehicles — 12% above last week. On-time delivery held at 94%, 1pp below target. Fuel consumption rose 4% driven entirely by TRK-023 idle events at Zone B (+48L above plan). No safety incidents recorded. V. Cole triggered 4 of this week\'s 12 speed violations. Recommend: (1) schedule TRK-023 maintenance Mon morning, (2) coaching session for V. Cole before Tuesday dispatch.',
  },
  {
    id: 'fuel_deep',
    title: 'Fuel Efficiency Deep-Dive',
    subtitle: 'Last 30 days — All vehicles',
    type: 'ai_generated',
    health: 'warning',
    kpis: [
      { label: 'Best Vehicle',     value: 'CAR-112',  delta: '8.1 L/100',  health: 'healthy'  },
      { label: 'Worst Vehicle',    value: 'TRK-023',  delta: '10.4 L/100', health: 'critical' },
      { label: 'Fleet Average',    value: '8.4 L/100',delta: '−8% vs target',health: 'warning' },
      { label: 'Est. Monthly Cost',value: '$1,248',   delta: '+$94 vs plan',health: 'warning'  },
    ],
    insight: 'TRK-023 is 24% above baseline. Idle time + Route C detours are primary causes. Fixing idle alone saves ~$180/month.',
    analysis: 'CAR-112 leads the fleet at 8.1L/100km — 10% better than target. TRK-023 is the outlier at 10.4L/100km, 24% above baseline. Two root causes identified: (1) Zone B idle events totaling 2.4h on Tuesday, (2) Route C added avg 18km per trip this month due to roadwork. Addressing idle scheduling saves est. $110/month. Rerouting via Route D saves est. $70/month. Combined action brings TRK-023 to within 8% of fleet average.',
  },
  {
    id: 'driver_score',
    title: 'Driver Safety Scorecard',
    subtitle: 'This month · 5 drivers',
    type: 'ai_generated',
    health: 'warning',
    kpis: [
      { label: 'Top Driver',      value: 'A. Miller', delta: '94 pts',       health: 'healthy'  },
      { label: 'Needs Coaching',  value: 'V. Cole',   delta: '61 pts',       health: 'critical' },
      { label: 'Fleet Average',   value: '82 pts',    delta: '+6 pts',       health: 'warning'  },
      { label: 'Violations',      value: '12',        delta: '+4 this week', health: 'critical' },
    ],
    insight: 'V. Cole\'s score dropped 9pts — 8 of 12 speeding events attributed to him. Mandatory coaching recommended.',
    analysis: 'A. Miller leads with 94pts — zero incidents, 3 routes completed on time. R. Evans improved +4pts after last month\'s coaching. V. Cole dropped 9pts this month: 8 of 12 speed violations attributed to him, all on Highway A-107 between 18:00–21:00. His score of 61 is 29pts below fleet average. Risk: if trend continues, insurance premium adjustment is likely at Q2 review. Immediate action: mandatory 2h safety coaching before next dispatch assignment.',
  },
  {
    id: 'maintenance',
    title: 'Maintenance & Downtime Report',
    subtitle: 'Q1 2026 · Fleet of 5',
    type: 'automated',
    health: 'critical',
    kpis: [
      { label: 'Overdue Service', value: '2 vehicles', delta: 'TRK-023, VAN-047', health: 'critical' },
      { label: 'Avg Downtime',    value: '4.2 hrs',    delta: '+1.1 vs Q4',       health: 'warning'  },
      { label: 'Service Cost',    value: '$2,340',     delta: 'on track',         health: 'healthy'  },
      { label: 'Next Due',        value: 'CAR-112',    delta: 'in 3,200 km',      health: 'healthy'  },
    ],
    insight: 'Delaying TRK-023 service beyond this week risks brake failure. Reactive repair cost estimate: $1,800+.',
    analysis: 'TRK-023 brake system is 3 weeks overdue — brake wear sensor shows 82% degradation. VAN-047 oil change is 1,200km overdue. Both are grounded risks for this week\'s schedule. Depot #3 has 2 service bays free Monday 08:00–14:00. Booking both slots eliminates risk. CAR-112 is next in line at 3,200km — no action needed this month. Total Q1 service cost $2,340 is on track vs $2,500 budget.',
  },
];
