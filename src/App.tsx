import React, { useEffect, useState, useCallback } from 'react';
import { DataProvider } from './lib/dataContext';
import type { PageRoute } from './lib/types';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { OfflineIndicator } from './components/DesktopSaver';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { FacultyPage } from './pages/FacultyPage';
import { NewsEventsPage } from './pages/NewsEventsPage';
import { GalleryPage } from './pages/GalleryPage';
import { SocialHubPage } from './pages/SocialHubPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { AdminPage } from './pages/AdminPage';

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: 'Wholeworldtechnologies School & College – Admissions & Academics',
  about: 'About Us – Wholeworldtechnologies School & College',
  academics: 'School & College Academics – Wholeworldtechnologies',
  admissions: 'Admissions & Enquiry – Wholeworldtechnologies',
  faculty: 'Faculty Directory – Wholeworldtechnologies',
  news: 'News & Events – Wholeworldtechnologies',
  gallery: 'Campus Gallery – Wholeworldtechnologies',
  social: 'Social Media Hub – Wholeworldtechnologies',
  contact: 'Contact Us – Wholeworldtechnologies',
  privacy: 'Privacy Policy – Wholeworldtechnologies',
  admin: 'Admin Panel – Wholeworldtechnologies',
};

const VALID_ROUTES: PageRoute[] = [
  'home',
  'about',
  'academics',
  'admissions',
  'faculty',
  'news',
  'gallery',
  'social',
  'contact',
  'privacy',
  'admin',
];

function parseHash(): { route: PageRoute; itemId?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { route: 'home' };
  const [segment, itemId] = raw.split('/');
  if (VALID_ROUTES.includes(segment as PageRoute)) {
    return { route: segment as PageRoute, itemId: itemId || undefined };
  }
  return { route: 'home' };
}

function AppShell() {
  const [loc, setLoc] = useState<{ route: PageRoute; itemId?: string }>(parseHash);

  useEffect(() => {
    const onHashChange = () => setLoc(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[loc.route] || ROUTE_TITLES.home;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [loc.route, loc.itemId]);

  const handleNavigate = useCallback((route: PageRoute, itemId?: string) => {
    const nextHash = itemId ? `#/${route}/${itemId}` : route === 'home' ? '#/' : `#/${route}`;
    window.location.hash = nextHash;
    setLoc({ route, itemId });
  }, []);

  return (
    <Layout route={loc.route} onNavigate={handleNavigate}>
      {loc.route === 'home' && <HomePage onNavigate={handleNavigate} />}
      {loc.route === 'about' && <AboutPage onNavigate={handleNavigate} />}
      {loc.route === 'academics' && <AcademicsPage onNavigate={handleNavigate} />}
      {loc.route === 'admissions' && <AdmissionsPage />}
      {loc.route === 'faculty' && <FacultyPage onNavigate={handleNavigate} />}
      {loc.route === 'news' && (
        <NewsEventsPage selectedId={loc.itemId} onNavigate={handleNavigate} />
      )}
      {loc.route === 'gallery' && <GalleryPage />}
      {loc.route === 'social' && <SocialHubPage onNavigate={handleNavigate} />}
      {loc.route === 'contact' && <ContactPage />}
      {loc.route === 'privacy' && <PrivacyPolicyPage />}
      {loc.route === 'admin' && <AdminPage onNavigate={handleNavigate} />}
      <OfflineIndicator />
    </Layout>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <DataProvider>
        <AppShell />
      </DataProvider>
    </ErrorBoundary>
  );
}
