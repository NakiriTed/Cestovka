import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AIChatbot } from './components/AIChatbot';
import { AuthModal } from './components/AuthModal';

import { HomePage } from './pages/HomePage';
import { PlannerPage } from './pages/PlannerPage';
import { JapanesePage } from './pages/JapanesePage';
import { KoreanPage } from './pages/KoreanPage';
import { JapanGuidePage } from './pages/JapanGuidePage';
import { KoreaGuidePage } from './pages/KoreaGuidePage';
import { ForumPage } from './pages/ForumPage';
import { GalleryPage } from './pages/GalleryPage';
import { MapPage } from './pages/MapPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CancellationPage } from './pages/CancellationPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';

import '../styles.css';

function DocumentTitleUpdater() {
  const { pathname } = useLocation();
  const { currentLang } = useLanguage();
  const isEn = currentLang === 'en';

  useEffect(() => {
    const brand = isEn ? "Ted's Eastern World" : 'Tedův východní svět';
    const titles = {
      '/': isEn ? `Home | ${brand}` : `${brand} | Japonsko & Jižní Korea`,
      '/planner': isEn ? `Trip Planner | ${brand}` : `Plánovač zájezdů | ${brand}`,
      '/map': isEn ? `Interactive Map | ${brand}` : `Interaktivní mapa | ${brand}`,
      '/gallery': isEn ? `Photo Gallery | ${brand}` : `Fotogalerie | ${brand}`,
      '/japan': isEn ? `Japan Guide | ${brand}` : `Průvodce Japonskem | ${brand}`,
      '/korea': isEn ? `South Korea Guide | ${brand}` : `Průvodce Jižní Koreou | ${brand}`,
      '/japonsky': isEn ? `Learn Japanese | ${brand}` : `Japonština | ${brand}`,
      '/korejsky': isEn ? `Learn Korean | ${brand}` : `Korejština | ${brand}`,
      '/about': isEn ? `About Me | ${brand}` : `O mně | ${brand}`,
      '/forum': isEn ? `Community Forum | ${brand}` : `Cestovatelské fórum | ${brand}`,
      '/contact': isEn ? `Contact | ${brand}` : `Kontakt | ${brand}`,
      '/cancellation': isEn ? `Cancellation Policy | ${brand}` : `Storno podmínky | ${brand}`,
      '/profile': isEn ? `User Profile | ${brand}` : `Můj profil | ${brand}`,
      '/admin': `Admin CMS | ${brand}`
    };
    document.title = titles[pathname] || (isEn ? `Page Not Found (404) | ${brand}` : `Stránka nenalezena (404) | ${brand}`);
  }, [pathname, isEn]);

  return null;
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <DataProvider>
            <Router>
              <ScrollToTop />
              <DocumentTitleUpdater />
              <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                <Navbar />
                <div style={{ flex: 1 }}>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/planner" element={<PlannerPage />} />
                    <Route path="/japonsky" element={<JapanesePage />} />
                    <Route path="/korejsky" element={<KoreanPage />} />
                    <Route path="/japan" element={<JapanGuidePage />} />
                    <Route path="/korea" element={<KoreaGuidePage />} />
                    <Route path="/forum" element={<ForumPage />} />
                    <Route path="/gallery" element={<GalleryPage />} />
                    <Route path="/map" element={<MapPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/cancellation" element={<CancellationPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/admin" element={<AdminPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </div>
                <Footer />
                <AIChatbot />
                <AuthModal />
              </div>
            </Router>
          </DataProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
