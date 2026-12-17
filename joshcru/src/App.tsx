import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import Home from './components/pages/Home';
import Projects from './components/pages/Projects';
import Contact from './components/pages/Contact';
import './styles/site.css';

// The thesis and the rebalancer are large and rarely visited, so they (and the
// old App.css they use) are only downloaded when someone opens them.
const ThesisApp = lazy(() => import('./components/thesis/ThesisApp'));
const RebalanceCalculator = lazy(() => import('./components/pages/RebalanceCalculator'));

const SiteNav = () => (
  <header className="site-wrap site-nav">
    <Link to="/" className="site-nav__name">Joshua Cruzado</Link>
    <ul className="site-nav__links">
      <li><NavLink to="/projects">Projects</NavLink></li>
      <li><NavLink to="/thesis">Thesis</NavLink></li>
      <li><NavLink to="/contact">Contact</NavLink></li>
    </ul>
  </header>
);

const SiteFooter = () => (
  <footer className="site-wrap">
    <div className="site-footer">© {new Date().getFullYear()} Joshua Cruzado</div>
  </footer>
);

const routes = (
  <Suspense fallback={null}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/rebalance-calculator" element={<RebalanceCalculator />} />
      <Route path="/thesis/*" element={<ThesisApp />} />
    </Routes>
  </Suspense>
);

const AppContent = () => {
  const { pathname } = useLocation();

  // Thesis pages have their own layout and styles.
  if (pathname.startsWith('/thesis')) {
    return (
      <div className="app-container thesis-theme">
        <main className="content thesis-theme">{routes}</main>
      </div>
    );
  }

  // The rebalancer keeps its original dark styling until it gets its own redesign.
  if (pathname.startsWith('/rebalance-calculator')) {
    return (
      <div className="app-container dark-theme">
        <SiteNav />
        <main className="content dark-theme">{routes}</main>
      </div>
    );
  }

  return (
    <div className="site">
      <SiteNav />
      <main className="site-main">{routes}</main>
      <SiteFooter />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
