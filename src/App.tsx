/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Hero } from './components/Hero';
import { Navbar, type PanelTopic } from './components/Navbar';
import { PanelModal } from './components/PanelModal';
import { ScrubVideo } from './components/ScrubVideo';

export default function App() {
  const [activeTopic, setActiveTopic] = useState<PanelTopic | null>(null);

  return (
    <div className="relative min-h-screen bg-black text-white">
      <ScrubVideo />
      <Navbar
        onSelectTopic={(topic) => setActiveTopic(topic)}
        onReset={() => setActiveTopic(null)}
      />
      <Hero onSelectTopic={(topic) => setActiveTopic(topic)} />
      <PanelModal topic={activeTopic} onClose={() => setActiveTopic(null)} />
    </div>
  );
}
