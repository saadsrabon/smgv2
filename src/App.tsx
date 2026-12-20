import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import HomepageSections from './components/layout/HomepageSections';
import SiteMeta from './components/layout/SiteMeta';
import Analytics from './components/pages/Analytics';
import Gallery from './components/pages/Gallery';
import PreviewHomepage from './pages/PreviewHomepage';
import FounderModal from './components/ui/FounderModal';
import { useFounderModal } from './hooks/useFounderModal';
import './lib/i18n'; // Import i18n configuration

function App() {
  const { isModalOpen, closeModal } = useFounderModal();
  const isPreview = window.location.pathname.startsWith('/preview');

  return (
    <Router>
      <ScrollToTop />
      <SiteMeta />
      <div className="min-h-screen bg-light-bg">
        {!isPreview && <Header />}
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/preview/homepage" element={<PreviewHomepage />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
        {!isPreview && <Footer />}
        {!isPreview && <FounderModal isOpen={isModalOpen} onClose={closeModal} />}
      </div>
    </Router>
  );
}

// Main page component with hash handling
function MainPage() {
  useEffect(() => {
    const handleHashNavigation = () => {
      const hash = window.location.hash;
      if (hash) {
        // Remove the # and scroll to the element
        const elementId = hash.substring(1);
        const element = document.getElementById(elementId);
        if (element) {
          // Add a small delay to ensure the page is fully loaded
          setTimeout(() => {
            element.scrollIntoView({ 
              behavior: 'smooth',
              block: 'start'
            });
          }, 100);
        }
      }
    };

    // Check for hash on component mount
    handleHashNavigation();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashNavigation);
    
    return () => {
      window.removeEventListener('hashchange', handleHashNavigation);
    };
  }, []);

  return (
    <main>
      <HomepageSections />
    </main>
  );
}

export default App
