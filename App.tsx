
import React, { useState } from 'react';
import Home from './pages/Home';
import Services from './pages/Services';
import Contacts from './pages/Contacts';
import Resources from './pages/Resources';
import BottomNav from './components/BottomNav';
import Navbar from './components/Navbar';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('inicio');
  const [targetSection, setTargetSection] = useState<string | undefined>(undefined);

  const navigateTo = (page: Page, section?: string) => {
    setTargetSection(section);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'inicio':
        return <Home onNavigate={navigateTo} />;
      case 'servicos':
        return <Services onNavigate={navigateTo} activeSection={targetSection} />;
      case 'recursos':
        return <Resources onNavigate={navigateTo} />;
      case 'contactos':
        return <Contacts onNavigate={navigateTo} />;
      default:
        return <Home onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-navy">
      {/* Desktop Navigation */}
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      {/* Dynamic Content */}
      <main className="flex-1 pb-24 md:pb-12 md:pt-16">
        {renderPage()}
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNav currentPage={currentPage} onNavigate={navigateTo} />
    </div>
  );
};

export default App;
