import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NotebookPortfolio } from './components/NotebookPortfolio';
import { Capabilities } from './components/Capabilities';
import { Process } from './components/Process';
import { InquiryFooter } from './components/InquiryFooter';

export function App() {
  const [selectedScope, setSelectedScope] = useState<string>('MVP Build');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-cream text-ink overflow-x-clip">
        <Header />
        <main>
          <Hero />
          <NotebookPortfolio />
          <Capabilities onSelectScope={setSelectedScope} />
          <Process />
        </main>
        <InquiryFooter
          selectedScope={selectedScope}
          onScopeChange={setSelectedScope}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
