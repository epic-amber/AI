import type { FC, ReactNode } from 'react';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

export const BottomSheet: FC<BottomSheetProps> = ({ open, onClose, children }) => {
  if (!open) return null;
  return (
    <>
      <div
        role="presentation"
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(7, 10, 18, 0.7)',
          backdropFilter: 'blur(6px)',
          zIndex: 200,
        }}
      />
      <div
        role="dialog"
        aria-modal
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          maxWidth: 700,
          margin: '0 auto',
          background: 'var(--surface-card)',
          border: '1px solid var(--bd-strong)',
          borderBottom: 'none',
          borderRadius: 'var(--radius-card-lg)',
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
          padding: 24,
          maxHeight: '72vh',
          overflowY: 'auto',
          zIndex: 201,
          animation: 'slideUp 0.25s ease',
          boxShadow: 'var(--shadow-card-hover)',
        }}
      >
        <div
          style={{
            width: 36,
            height: 3,
            background: 'var(--mu2)',
            borderRadius: 2,
            margin: '0 auto 18px',
            flexShrink: 0,
          }}
          aria-hidden
        />
        {children}
      </div>
    </>
  );
};
