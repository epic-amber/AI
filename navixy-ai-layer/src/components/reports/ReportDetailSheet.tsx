import type { FC } from 'react';
import type { Report } from '../../types';
import { BottomSheet } from '../layout/BottomSheet';
import { ReportKpiCell } from './ReportKpiCell';

interface ReportDetailSheetProps {
  open: boolean;
  report: Report | null;
  onClose: () => void;
  onAskAi: (text: string) => void;
}

export const ReportDetailSheet: FC<ReportDetailSheetProps> = ({ open, report, onClose, onAskAi }) => {
  if (!report) return null;

  return (
    <BottomSheet open={open} onClose={onClose}>
      <div style={{ paddingTop: 0 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 12,
            marginBottom: 20,
            padding: 16,
            background: 'var(--surface-hover)',
            borderRadius: 'var(--radius-card)',
          }}
        >
          {report.kpis.map((cell) => (
            <ReportKpiCell key={cell.label} cell={cell} />
          ))}
        </div>
        <div
          style={{
            marginBottom: 20,
            padding: 16,
            background: 'var(--surface-hover)',
            borderRadius: 'var(--radius-card)',
            border: '1px solid var(--bd)',
          }}
        >
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10 }}>
            <span style={{ color: 'var(--ac-glow)', fontSize: 14 }}>⬡</span>
            <h3 style={{ fontSize: 14, fontWeight: 600, margin: 0, marginBottom: 8 }}>AI Analysis</h3>
          </div>
          <p style={{ fontSize: 14, color: 'var(--tx)', lineHeight: 1.6, margin: 0 }}>{report.analysis}</p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button
            type="button"
            onClick={() => { onAskAi(`Dig deeper into: ${report.title}`); onClose(); }}
            style={{
              flex: 1,
              padding: '12px 16px',
              background: 'var(--ac)',
              color: 'var(--tx)',
              border: 'none',
              borderRadius: 'var(--radius-btn)',
              fontFamily: 'var(--fd)',
              fontWeight: 600,
              fontSize: 14,
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--ac-hover)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--ac)'; }}
          >
            → Ask AI to dig deeper
          </button>
          <button
            type="button"
            onClick={() => {}}
            style={{
              padding: '12px 16px',
              background: 'transparent',
              color: 'var(--tx)',
              border: '1px solid var(--bd)',
              borderRadius: 'var(--radius-btn)',
              fontFamily: 'var(--fd)',
              fontSize: 14,
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'border-color 0.2s, background 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--bd-strong)';
              e.currentTarget.style.background = 'var(--surface-hover)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--bd)';
              e.currentTarget.style.background = 'transparent';
            }}
          >
            📥 Download PDF
          </button>
        </div>
      </div>
    </BottomSheet>
  );
};
