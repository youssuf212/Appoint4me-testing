import React, { useState, useCallback, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ServicesPage from './components/ServicesPage';
import SettingsPage from './components/SettingsPage';
import ClientsPage from './components/ClientsPage';
import PaymentsPage from './components/PaymentsPage';
import SubscribeSuccessPage from './components/SubscribeSuccessPage';
import SubscribeCancelPage from './components/SubscribeCancelPage';

export type Page = 'dashboard' | 'services' | 'clients' | 'settings' | 'payments';
export type Theme = 'light' | 'dark';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleLogin = useCallback(() => {
    // Clear URL params and path after successful login from subscription
    window.history.pushState({}, '', window.location.origin);
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  }, []);

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
  }, []);
  
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'services':
        return <ServicesPage />;
      case 'clients':
        return <ClientsPage />;
      case 'settings':
        return <SettingsPage />;
      case 'payments':
        return <PaymentsPage />;
      default:
        return <Dashboard />;
    }
  };

  const path = window.location.pathname;
  if (path === '/subscribe-success') {
    return <SubscribeSuccessPage onGoToDashboard={handleLogin} />;
  }
  if (path === '/subscribe-cancel') {
    return <SubscribeCancelPage />;
  }

  if (!isLoggedIn) {
    return <LandingPage onLogin={handleLogin} />;
  }

  return (
    <Layout
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      onLogout={handleLogout}
      theme={theme}
      setTheme={setTheme}
    >
      {renderPage()}
    </Layout>
  );
};

export default App;