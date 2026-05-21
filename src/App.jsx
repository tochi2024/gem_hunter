import { useState } from 'react';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import PhaseView from './components/PhaseView.jsx';
import FlagsView from './components/FlagsView.jsx';
import ChecklistView from './components/ChecklistView.jsx';
import { phases, redFlags, greenFlags, quickChecklist } from './data/phases.js';

export default function App() {
  const [activeChain, setActiveChain] = useState('solana');
  const [activePhase, setActivePhase] = useState(1);

  const currentPhase = phases.find(p => p.id === activePhase);

  const renderContent = () => {
    if (activePhase === 'flags') {
      return <FlagsView redFlags={redFlags} greenFlags={greenFlags} />;
    }
    if (activePhase === 'checklist') {
      return <ChecklistView checklist={quickChecklist} />;
    }
    if (currentPhase) {
      return <PhaseView phase={currentPhase} activeChain={activeChain} />;
    }
    return null;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      <Header activeChain={activeChain} setActiveChain={setActiveChain} />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar phases={phases} activePhase={activePhase} setActivePhase={setActivePhase} />
        <main style={{
          flex: 1, overflowY: 'auto',
          padding: '32px',
          background: 'var(--bg-base)',
        }}>
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
