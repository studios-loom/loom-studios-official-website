import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NotebookPortfolio } from './components/NotebookPortfolio';
import { Capabilities } from './components/Capabilities';
import { Process } from './components/Process';
import { InquiryFooter } from './components/InquiryFooter';

const SCOPE_ORDER = ['Web', 'Mobile', 'Backend Integration'];

export function App() {
  const [selectedScopes, setSelectedScopes] = useState<string[]>(['Web']);

  const handleBookScope = (scopeOption: string) => {
    setSelectedScopes((prev) => {
      if (prev.includes(scopeOption)) return prev;
      const merged = [...prev, scopeOption];
      return SCOPE_ORDER.filter((opt) => merged.includes(opt));
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-cream text-ink overflow-x-clip">
        <Header />
        <main>
          <Hero />
          <NotebookPortfolio />
          <Capabilities onSelectScope={handleBookScope} />
          <Process />
        </main>
        <InquiryFooter
          selectedScopes={selectedScopes}
          onScopesChange={setSelectedScopes}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
