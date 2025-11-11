import React, { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import SocialHub from './components/SocialHub';
import InteractiveNetwork from './components/InteractiveNetwork';


const App: React.FC = () => {
  const [view, setView] = useState<'network' | 'hub'>('network');

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black text-cyan-400">
      {/* The grid is now rendered inside InteractiveNetwork */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-4">
        <div className="w-full max-w-6xl h-full flex flex-col bg-black/60 backdrop-blur-sm border border-cyan-500/50 shadow-[0_0_20px_theme(colors.cyan.500)] rounded-lg overflow-hidden">
          <Header />
          <Navigation currentView={view} setView={setView} />
          <main className="flex-1 overflow-hidden">
             {view === 'hub' && <SocialHub />}
             {view === 'network' && <InteractiveNetwork />}
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;