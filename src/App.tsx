import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { VisitedProvider } from './contexts/VisitedContext';
import { ArcadeProvider, useArcade } from './contexts/ArcadeContext';
import rewinds from './data/rewinds.json';
import { Home } from './pages/Home';
import { Category } from './pages/Category';
import { Submit } from './pages/Submit';
import { About } from './pages/About';

const BG_STARS = [
  { top: '8%', left: '12%', delay: '0s' },
  { top: '18%', left: '84%', delay: '0.7s' },
  { top: '34%', left: '6%', delay: '1.3s' },
  { top: '52%', left: '92%', delay: '0.4s' },
  { top: '74%', left: '16%', delay: '1.8s' },
  { top: '86%', left: '78%', delay: '0.9s' },
];

function AppShell() {
  const { crtOn, konamiActive } = useArcade();

  return (
    <div className={`min-h-screen flex flex-col bg-bg bg-pixel-grid relative ${konamiActive ? 'konami-active' : ''}`}>
      {/* Twinkling 2px pixel stars */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        {BG_STARS.map((s, i) => (
          <span
            key={i}
            className="absolute w-[2px] h-[2px] bg-fg pixel-star"
            style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          />
        ))}
      </div>

      {/* Optional 3% CRT scanlines */}
      {crtOn && (
        <div className="pointer-events-none fixed inset-0 z-50 crt-scanlines" aria-hidden="true" />
      )}

      <div className="relative z-10 flex flex-col min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/c/:category" element={<Category />} />
          <Route path="/submit" element={<Submit />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ArcadeProvider>
        <VisitedProvider totalCount={rewinds.length}>
          <BrowserRouter>
            <AppShell />
          </BrowserRouter>
        </VisitedProvider>
      </ArcadeProvider>
    </MotionConfig>
  );
}
