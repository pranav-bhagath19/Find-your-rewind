import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { VisitedProvider } from './contexts/VisitedContext';
import rewinds from './data/rewinds.json';
import { Home } from './pages/Home';
import { Category } from './pages/Category';
import { Submit } from './pages/Submit';
import { About } from './pages/About';

export function App() {
  return (
    <ThemeProvider>
      <VisitedProvider totalCount={rewinds.length}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/c/:category" element={<Category />} />
            <Route path="/submit" element={<Submit />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </BrowserRouter>
      </VisitedProvider>
    </ThemeProvider>
  );
}
