import React, { useState } from 'react';
import type { Page, Theme } from '../App';
import { Logo, DashboardIcon, ServicesIcon, ClientsIcon, SettingsIcon, PaymentsIcon, LogoutIcon, BellIcon, SunIcon, MoonIcon, MOCK_NOTIFICATIONS } from '../constants';
import type { Notification } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  onLogout: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon: Icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 rounded-lg transition-all duration-200 ${
      isActive ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
    }`}
  >
    <Icon className="w-6 h-6 mr-4" />
    <span className="font-semibold">{label}</span>
  </button>
);

const Layout: React.FC<LayoutProps> = ({ children, currentPage, setCurrentPage, onLogout, theme, setTheme }) => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <div className="min-h-screen flex text-gray-800 dark:text-white">
       <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.05)_0%,_transparent_40%)] dark:bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.1)_0%,_transparent_40%)]"></div>
       <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.05)_0%,_transparent_40%)] dark:bg-[radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.1)_0%,_transparent_40%)]"></div>
      
      <aside className="w-64 bg-white/80 dark:bg-black/20 backdrop-blur-xl p-4 flex-shrink-0 flex flex-col border-r border-black/10 dark:border-white/10 relative z-20">
        <div className="px-4 mb-10">
          <Logo className="h-10 w-auto" />
        </div>
        <nav className="flex-grow space-y-2">
          <NavItem icon={DashboardIcon} label="Dashboard" isActive={currentPage === 'dashboard'} onClick={() => setCurrentPage('dashboard')} />
          <NavItem icon={ServicesIcon} label="Services" isActive={currentPage === 'services'} onClick={() => setCurrentPage('services')} />
          <NavItem icon={ClientsIcon} label="Clients" isActive={currentPage === 'clients'} onClick={() => setCurrentPage('clients')} />
          <NavItem icon={PaymentsIcon} label="Payments" isActive={currentPage === 'payments'} onClick={() => setCurrentPage('payments')} />
          <NavItem icon={SettingsIcon} label="Settings" isActive={currentPage === 'settings'} onClick={() => setCurrentPage('settings')} />
        </nav>
        <div>
           <NavItem icon={LogoutIcon} label="Logout" isActive={false} onClick={onLogout} />
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-auto relative z-10">
        <header className="flex items-center justify-end p-4 lg:p-6 space-x-4">
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10">
                {theme === 'dark' ? <SunIcon className="w-6 h-6" /> : <MoonIcon className="w-6 h-6" />}
            </button>
            <div className="relative">
                <button onClick={() => setShowNotifications(s => !s)} className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10">
                    <BellIcon className="w-6 h-6" />
                    {MOCK_NOTIFICATIONS.some(n => !n.read) && <span className="absolute top-2 right-2 block h-2 w-2 rounded-full bg-blue-500"></span>}
                </button>
                {showNotifications && (
                    <div className="absolute top-full right-0 mt-2 w-80 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-black/10 dark:border-white/10 rounded-lg shadow-2xl">
                       <div className="p-3 font-semibold border-b border-black/10 dark:border-white/10">Notifications</div>
                       <div className="p-2 space-y-1">
                           {MOCK_NOTIFICATIONS.map(n => (
                               <div key={n.id} className={`p-2 rounded-md ${!n.read ? 'bg-blue-500/10' : ''}`}>
                                   <p className="text-sm">{n.text}</p>
                                   <p className="text-xs text-gray-500 dark:text-gray-400">{n.time}</p>
                               </div>
                           ))}
                       </div>
                    </div>
                )}
            </div>
        </header>
        <div className="flex-1 p-6 lg:p-10 pt-0">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;