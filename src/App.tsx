/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Landing from './components/Landing';
import Dashboard from './components/Dashboard';
import ThreeBg from './components/ThreeBg';

export default function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');

  return (
    <div className="relative min-h-screen text-draft selection:bg-draft selection:text-blueprint">
      <ThreeBg />
      
      {view === 'landing' ? (
        <Landing onEnter={() => setView('dashboard')} />
      ) : (
        <Dashboard onBack={() => setView('landing')} />
      )}

      <footer className="fixed bottom-4 left-4 text-[10px] uppercase tracking-[0.4em] opacity-30 z-0">
        ArchDraft Core v1.0.42 // Offline Simulation Mode
      </footer>
    </div>
  );
}

