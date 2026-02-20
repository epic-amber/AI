import { useState } from 'react';
import type { TabId, ChipId } from './types';
import { NavBar } from './components/layout/NavBar';
import { HomeScreen } from './screens/HomeScreen';
import { BuilderScreen } from './screens/BuilderScreen';
import { TrackersScreen } from './screens/TrackersScreen';
import { ReportsScreen } from './screens/ReportsScreen';

type AppState =
  | { screen: 'home' }
  | { screen: 'builder'; chipId: ChipId; text: string }
  | { screen: 'trackers' }
  | { screen: 'reports' };

function getActiveTab(state: AppState): TabId {
  switch (state.screen) {
    case 'home':
    case 'builder':
      return 'home';
    case 'trackers':
      return 'trackers';
    case 'reports':
      return 'reports';
    default:
      return 'home';
  }
}

function App() {
  const [appState, setAppState] = useState<AppState>({ screen: 'home' });
  const [homeText, setHomeText] = useState('');

  const activeTab = getActiveTab(appState);

  const handleTabChange = (tab: TabId) => {
    if (tab === 'home') setAppState({ screen: 'home' });
    else if (tab === 'trackers') setAppState({ screen: 'trackers' });
    else if (tab === 'reports') setAppState({ screen: 'reports' });
  };

  const handleHomeSubmit = (payload: { chipId?: ChipId; text: string }) => {
    const text = payload.text.trim() || homeText.trim();
    if (payload.chipId) {
      setAppState({ screen: 'builder', chipId: payload.chipId, text });
    } else {
      setAppState({ screen: 'builder', chipId: 'anomaly', text });
    }
  };

  const handleAskAi = (text: string) => {
    setAppState({ screen: 'builder', chipId: 'anomaly', text });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <NavBar activeTab={activeTab} onTabChange={handleTabChange} />
      {appState.screen === 'home' && (
        <HomeScreen
          text={homeText}
          onTextChange={setHomeText}
          onSubmit={handleHomeSubmit}
        />
      )}
      {appState.screen === 'builder' && (
        <BuilderScreen
          chipId={appState.chipId}
          initialText={appState.text}
          onBack={() => setAppState({ screen: 'home' })}
          onAskAi={handleAskAi}
        />
      )}
      {appState.screen === 'trackers' && <TrackersScreen onAskAi={handleAskAi} />}
      {appState.screen === 'reports' && <ReportsScreen onAskAi={handleAskAi} />}
    </div>
  );
}

export default App;
