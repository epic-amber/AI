import type { FC } from 'react';
import type { TabId } from '../../types';
import { PulsingDot } from '../ui/PulsingDot';

interface NavBarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const TABS: { id: TabId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'trackers', label: 'Trackers' },
  { id: 'reports', label: 'Reports' },
];

export const NavBar: FC<NavBarProps> = ({ activeTab, onTabChange }) => (
  <nav
    style={{
      height: 54,
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottom: '1px solid var(--bd)',
      background: 'rgba(7, 10, 18, 0.9)',
      backdropFilter: 'blur(12px)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      padding: '0 20px',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <img
        src="/logo.svg"
        alt="Navixy AI"
        style={{ height: 28, width: 'auto', display: 'block' }}
      />
      <span
        style={{
          fontFamily: 'var(--fm)',
          fontSize: 12,
          fontWeight: 600,
          color: 'var(--ac-glow)',
          border: '1px solid var(--ac)',
          padding: '4px 8px',
          borderRadius: 10,
        }}
      >
        AI LAYER
      </span>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            style={{
              padding: '8px 16px',
              border: '1px solid transparent',
              borderRadius: 'var(--radius-btn)',
              background: isActive ? 'var(--surface-hover)' : 'transparent',
              borderColor: isActive ? 'var(--bd-strong)' : 'transparent',
              color: isActive ? 'var(--tx)' : 'var(--tx-muted)',
              fontFamily: 'var(--fd)',
              fontSize: 14,
              fontWeight: 500,
              cursor: 'pointer',
              position: 'relative',
            }}
            className="nav-tab"
          >
            {tab.label}
            {isActive && (
              <span
                style={{
                  position: 'absolute',
                  bottom: -1,
                  left: 16,
                  right: 16,
                  height: 2,
                  background: 'var(--ac)',
                  borderRadius: 1,
                }}
              />
            )}
          </button>
        );
      })}
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <PulsingDot />
      <span style={{ fontFamily: 'var(--fm)', fontSize: 12, color: 'var(--tx-muted)' }}>
        5 assets live
      </span>
      <span
        style={{
          width: 26,
          height: 26,
          borderRadius: '50%',
          background: 'var(--ac)',
        }}
        aria-hidden
      />
    </div>
  </nav>
);
