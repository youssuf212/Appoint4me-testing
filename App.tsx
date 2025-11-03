import React, { useCallback, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ServicesPage from './components/ServicesPage';
import SettingsPage from './components/SettingsPage';
import ClientsPage from './components/ClientsPage';
import PaymentsPage from './components/PaymentsPage';
import SubscribeSuccessPage from './components/SubscribeSuccessPage';
import SubscribeCancelPage from './components/SubscribeCancelPage';
import BusinessBookingPage from './components/BusinessBookingPage'; // New Import
import usePersistentState from './hooks/usePersistentState';
import { MOCK_SERVICES, MOCK_CLIENTS, MOCK_APPOINTMENTS, MOCK_CATEGORIES, MOCK_TRANSACTIONS } from './constants';
import type { Service, Client, Appointment, Category, Transaction, BusinessProfile } from './types';

export type Page = 'dashboard' | 'services' | 'clients' | 'settings' | 'payments';
export type Theme = 'light' | 'dark';
export type WorkingHours = Record<string, { open: string; close: string; enabled: boolean }>;

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = usePersistentState('isLoggedIn', false);
  const [currentPage, setCurrentPage] = usePersistentState<Page>('currentPage', 'dashboard');
  const [theme, setTheme] = usePersistentState<Theme>('theme', 'dark');
  
  // Persist all core application data
  const [services, setServices] = usePersistentState<Service[]>('services', MOCK_SERVICES);
  const [clients, setClients] = usePersistentState<Client[]>('clients', MOCK_CLIENTS);
  const [appointments, setAppointments] = usePersistentState<Appointment[]>('appointments', MOCK_APPOINTMENTS.map(a => ({...a, date: new Date(a.date)})));
  const [categories, setCategories] = usePersistentState<Category[]>('categories', MOCK_CATEGORIES);
  const [transactions, setTransactions] = usePersistentState<Transaction[]>('transactions', MOCK_TRANSACTIONS);
  const [workingHours, setWorkingHours] = usePersistentState<WorkingHours>('workingHours', {
    Sunday: { open: '09:00', close: '17:00', enabled: false },
    Monday: { open: '09:00', close: '17:00', enabled: true },
    Tuesday: { open: '09:00', close: '17:00', enabled: true },
    Wednesday: { open: '09:00', close: '17:00', enabled: true },
    Thursday: { open: '09:00', close: '17:00', enabled: true },
    Friday: { open: '09:00', close: '17:00', enabled: true },
    Saturday: { open: '10:00', close: '15:00', enabled: false },
  });
  const [businessProfile, setBusinessProfile] = usePersistentState<BusinessProfile>('businessProfile', {
    name: "My Awesome Business",
    phone: "555-123-4567",
    address: "123 Main St, Anytown, USA",
    slug: "my-awesome-business"
  });


  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleLogin = useCallback(() => {
    // Clear URL params and path after successful login from subscription
     try {
        window.history.replaceState({}, '', '/');
    } catch (e) {
        console.warn("Could not modify browser history:", e);
    }
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  }, [setIsLoggedIn, setCurrentPage]);

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
  }, [setIsLoggedIn]);
  
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard appointments={appointments} clients={clients} services={services} setAppointments={setAppointments} />;
      case 'services':
        return <ServicesPage services={services} setServices={setServices} categories={categories} setCategories={setCategories} />;
      case 'clients':
        return <ClientsPage clients={clients} setClients={setClients} appointments={appointments} />;
      case 'settings':
        return <SettingsPage workingHours={workingHours} setWorkingHours={setWorkingHours} businessProfile={businessProfile} setBusinessProfile={setBusinessProfile} />;
      case 'payments':
        return <PaymentsPage transactions={transactions} />;
      default:
        return <Dashboard appointments={appointments} clients={clients} services={services} setAppointments={setAppointments} />;
    }
  };

  const path = window.location.pathname;
  if (path === '/subscribe-success') {
    return <SubscribeSuccessPage onGoToDashboard={handleLogin} />;
  }
  if (path === '/subscribe-cancel') {
    return <SubscribeCancelPage />;
  }
  
  // Check if the path is a business page slug (not the root path and not a known app route)
  const isBusinessPagePath = path !== '/' && !path.startsWith('/subscribe');
  
  if (isBusinessPagePath) {
    return <BusinessBookingPage 
        services={services} 
        workingHours={workingHours} 
        businessProfile={businessProfile} 
    />;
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