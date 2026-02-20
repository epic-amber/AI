import type { FC } from 'react';
import type { ReportKpi } from '../../types';

interface ReportKpiCellProps {
  cell: ReportKpi;
}

export const ReportKpiCell: FC<ReportKpiCellProps> = ({ cell }) => (
  <div style={{ padding: '12px' }}>
    <div style={{ fontFamily: 'var(--fm)', fontSize: 12, textTransform: 'uppercase', color: 'var(--tx-muted)', marginBottom: 4 }}>
      {cell.label}
    </div>
    <div style={{ fontFamily: 'var(--fm)', fontSize: 14, fontWeight: 500, marginBottom: 4 }}>{cell.value}</div>
    <div style={{ fontSize: 12, color: `var(--${cell.health}-text)` }}>{cell.delta}</div>
  </div>
);
