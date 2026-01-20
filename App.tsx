import React from 'react';
import { HashRouter as Router, Routes, Route, ScrollRestoration } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/Home';
import ProgramPage from './pages/Program';
import SpeakersPage from './pages/Speakers';
import SpeakerDetailPage from './pages/SpeakerDetail';
import TalksPage from './pages/Talks';
import TalkDetailPage from './pages/TalkDetail';
import AttendPage from './pages/Attend';
import OrganizersPage from './pages/Organizers';

// Helper to scroll to top on route change (simulating ScrollRestoration in HashRouter)
const ScrollToTop = () => {
    const { pathname } = React.useMemo(() => new URL(window.location.href), [window.location.href]); // Hacky for HashRouter detection or just use useEffect
    
    React.useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/program" element={<ProgramPage />} />
          <Route path="/speakers" element={<SpeakersPage />} />
          <Route path="/speakers/:id" element={<SpeakerDetailPage />} />
          <Route path="/talks" element={<TalksPage />} />
          <Route path="/talks/:id" element={<TalkDetailPage />} />
          <Route path="/attend" element={<AttendPage />} />
          <Route path="/organizers" element={<OrganizersPage />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
