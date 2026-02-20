import { useState } from 'react';
import type { FC } from 'react';
import type { KpiData, PeriodId } from '../types';
import { KPI_DATA, INITIAL_ALERTS } from '../data/kpis';
import { AlertBanner } from '../components/trackers/AlertBanner';
import { PeriodTabs } from '../components/trackers/PeriodTabs';
import { KpiCard } from '../components/trackers/KpiCard';
import { KpiDetailSheet } from '../components/trackers/KpiDetailSheet';

interface TrackersScreenProps {
  onAskAi: (text: string) => void;
}

export const TrackersScreen: FC<TrackersScreenProps> = ({ onAskAi }) => {
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [period, setPeriod] = useState<PeriodId>('week');
  const [selectedKpi, setSelectedKpi] = useState<KpiData | null>(null);

  const visibleAlerts = alerts.filter((a) => a.visible);

  return (
    <div
      style={{
        flex: 1,
        overflowY: 'auto',
        padding: '20px 24px',
        animation: 'fadeUp 0.35s ease both',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
        {visibleAlerts.map((alert, index) => (
          <div
            key={alert.id}
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <AlertBanner
              alert={alert}
              onDismiss={(id) =>
                setAlerts((prev) =>
                  prev.map((a) => (a.id === id ? { ...a, visible: false } : a))
                )
              }
            />
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ fontSize: 'var(--fz-h3)', fontWeight: 600 }}>◉ Key Performance Indicators</h2>
        <PeriodTabs value={period} onChange={setPeriod} />
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 10,
        }}
      >
        {KPI_DATA.map((kpi) => (
          <KpiCard key={kpi.id} kpi={kpi} onClick={() => setSelectedKpi(kpi)} />
        ))}
      </div>

      <KpiDetailSheet
        open={!!selectedKpi}
        kpi={selectedKpi}
        onClose={() => setSelectedKpi(null)}
        onAskAi={onAskAi}
      />
    </div>
  );
};
