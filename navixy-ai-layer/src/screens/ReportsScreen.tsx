import { useState } from 'react';
import type { FC } from 'react';
import type { Report } from '../types';
import { REPORTS } from '../data/reports';
import { ReportCard } from '../components/reports/ReportCard';
import { ReportDetailSheet } from '../components/reports/ReportDetailSheet';

interface ReportsScreenProps {
  onAskAi: (text: string) => void;
}

export const ReportsScreen: FC<ReportsScreenProps> = ({ onAskAi }) => {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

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
      <h2 style={{ fontSize: 'var(--fz-h3)', fontWeight: 600, marginBottom: 16 }}>◉ Fleet Reports</h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 12,
        }}
      >
        {REPORTS.map((report) => (
          <ReportCard
            key={report.id}
            report={report}
            onClick={() => setSelectedReport(report)}
          />
        ))}
      </div>

      <ReportDetailSheet
        open={!!selectedReport}
        report={selectedReport}
        onClose={() => setSelectedReport(null)}
        onAskAi={onAskAi}
      />
    </div>
  );
};
