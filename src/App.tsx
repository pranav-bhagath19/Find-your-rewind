import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { VisitedProvider } from './contexts/VisitedContext';
import rewinds from './data/rewinds.json';
import { Home } from './pages/Home';
import { Category } from './pages/Category';
import { Submit } from './pages/Submit';
import { About } from './pages/About';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <VisitedProvider totalCount={rewinds.length}>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-bg text-fg">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/c/:category" element={<Category />} />
              <Route path="/submit" element={<Submit />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </div>
        </BrowserRouter>
      </VisitedProvider>
    </MotionConfig>
  );
}
