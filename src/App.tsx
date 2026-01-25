import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { useEffect, lazy, Suspense } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { PageLoader } from './components/PageLoader';


// Lazy load pages
const About = lazy(() => import('./pages/About').then(module => ({ default: module.About })));
const CaseStudyDetail = lazy(() => import('./pages/CaseStudyDetail').then(module => ({ default: module.CaseStudyDetail })));


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

import { LazyMotion, domAnimation } from 'framer-motion';

function App() {
  return (
    <ThemeProvider>
      <LazyMotion features={domAnimation}>
        <Router>
          <ScrollToTop />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/case-study/:id" element={<CaseStudyDetail />} />
            </Routes>
          </Suspense>
        </Router>
      </LazyMotion>
    </ThemeProvider>
  )
}
export default App
