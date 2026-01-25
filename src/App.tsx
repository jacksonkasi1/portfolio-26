import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { useEffect, lazy, Suspense } from 'react';
import { ThemeProvider } from './context/ThemeContext';

import { CaseStudyDetail } from './pages/CaseStudyDetail';

// Lazy load pages
const About = lazy(() => import('./pages/About').then(module => ({ default: module.About })));
// const CaseStudyDetail = lazy(() => import('./pages/CaseStudyDetail').then(module => ({ default: module.CaseStudyDetail })));


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <Suspense fallback={<div className="min-h-screen bg-canvas-default text-text-primary flex items-center justify-center">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/case-study/:id" element={<CaseStudyDetail />} />
          </Routes>
        </Suspense>
      </Router>
    </ThemeProvider>
  )
}
export default App

