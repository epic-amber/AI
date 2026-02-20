import type { Chip } from '../types';

export const CHIPS: Chip[] = [
  { id: 'anomaly',   icon: '◎', label: 'Anomaly Explainer',      hint: 'Why did fuel costs spike 34% on Tuesday?' },
  { id: 'predict',   icon: '⟳', label: 'Predictive Maintenance', hint: 'Forecast which vehicles need service next 30 days' },
  { id: 'narrative', icon: '≡', label: 'Fleet Story',            hint: 'Generate a plain-language weekly report for management' },
  { id: 'iot',       icon: '⬡', label: 'IoT Flow Builder',       hint: 'Build an IoT Logic flow: alert when temperature > 75°C and block engine', isIot: true },
  { id: 'dispatch',  icon: '↗', label: 'Smart Dispatch',         hint: 'Suggest optimal driver-to-job assignment based on history' },
  { id: 'sim',       icon: '◈', label: 'What-if Simulation',     hint: 'What happens if we cut the fleet by 2 vehicles this month?' },
];
