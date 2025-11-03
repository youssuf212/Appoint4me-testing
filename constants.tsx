import React from 'react';
import type { Appointment, Service, PricingTier, Client, Staff, Notification, Category, Transaction } from './types';

export const MOCK_CATEGORIES: Category[] = [
    { id: 'cat1', name: 'Consulting' },
    { id: 'cat2', name: 'Creative' },
    { id: 'cat3', name: 'Technical' },
];

export const MOCK_SERVICES: Service[] = [
  { id: '1', name: 'Business Consultation', description: '1-on-1 strategic advice session.', duration: 60, price: 150, categoryId: 'cat1', availableDays: ['Monday', 'Wednesday', 'Friday'] },
  { id: '2', name: 'Design Review', description: 'Get expert feedback on your design.', duration: 30, price: 75, categoryId: 'cat2', availableDays: ['Tuesday', 'Thursday'] },
  { id: '3', name: 'Project Kick-off', description: 'Initial meeting to start a new project.', duration: 90, price: 200, categoryId: 'cat1', availableDays: ['Monday'] },
  { id: '4', name: 'UI/UX Mockup Design', description: 'Full mockup design for one screen.', duration: 120, price: 250, categoryId: 'cat2', availableDays: ['Tuesday', 'Wednesday', 'Thursday'] },
  { id: '5', name: 'Technical Scoping', description: 'Define technical requirements.', duration: 60, price: 180, categoryId: 'cat3', availableDays: ['Friday'] },
];

const today = new Date();
export const MOCK_APPOINTMENTS: Appointment[] = [
  { id: 'a1', clientId: 'c1', clientName: 'Alice Johnson', serviceId: '1', serviceName: 'Business Consultation', date: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0), duration: 60 },
  { id: 'a2', clientId: 'c2', clientName: 'Bob Williams', serviceId: '2', serviceName: 'Design Review', date: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 11, 30), duration: 30 },
  { id: 'a3', clientId: 'c3', clientName: 'Charlie Brown', serviceId: '3', serviceName: 'Project Kick-off', date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1, 14, 0), duration: 90 },
  { id: 'a4', clientId: 'c4', clientName: 'Diana Prince', serviceId: '1', serviceName: 'Business Consultation', date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2, 10, 0), duration: 60 },
  { id: 'a5', clientId: 'c5', clientName: 'Ethan Hunt', serviceId: '4', serviceName: 'UI/UX Mockup Design', date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3, 13, 0), duration: 120 },
  { id: 'a6', clientId: 'c6', clientName: 'Fiona Glenanne', serviceId: '5', serviceName: 'Technical Scoping', date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 4, 16, 0), duration: 60 },
];

export const MOCK_CLIENTS: Client[] = [
    { id: 'c1', name: 'Alice Johnson', email: 'alice@example.com', joinDate: '2023-05-12', totalAppointments: 5, notes: 'Prefers morning appointments. Interested in technical services.' },
    { id: 'c2', name: 'Bob Williams', email: 'bob@example.com', joinDate: '2023-08-20', totalAppointments: 2, notes: '' },
    { id: 'c3', name: 'Charlie Brown', email: 'charlie@example.com', joinDate: '2023-11-02', totalAppointments: 8, notes: 'VIP client. Always pays on time.' },
    { id: 'c4', name: 'Diana Prince', email: 'diana@example.com', joinDate: '2024-01-15', totalAppointments: 3, notes: 'New client, referred by Alice.' },
    { id: 'c5', name: 'Ethan Hunt', email: 'ethan@example.com', joinDate: '2024-02-28', totalAppointments: 1, notes: '' },
    { id: 'c6', name: 'Fiona Glenanne', email: 'fiona@example.com', joinDate: '2024-03-10', totalAppointments: 4, notes: 'Follow up regarding the new project scope.' },
];

export const MOCK_STAFF: Staff[] = [
    { id: 's1', name: 'John Doe', role: 'Admin' },
    { id: 's2', name: 'Jane Smith', role: 'Staff' },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
    { id: 'n1', text: 'New appointment booked by Alice Johnson.', time: '10m ago', read: false },
    { id: 'n2', text: 'Your payment for the Pro plan was successful.', time: '1h ago', read: false },
    { id: 'n3', text: 'Charlie Brown rescheduled their appointment.', time: 'yesterday', read: true },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
    { id: 't1', clientName: 'Fiona Glenanne', amount: 180, date: '2024-07-20', status: 'Completed' },
    { id: 't2', clientName: 'Ethan Hunt', amount: 250, date: '2024-07-19', status: 'Completed' },
    { id: 't3', clientName: 'Diana Prince', amount: 150, date: '2024-07-18', status: 'Pending' },
    { id: 't4', clientName: 'Alice Johnson', amount: 150, date: '2024-07-15', status: 'Completed' },
    { id: 't5', clientName: 'Charlie Brown', amount: 200, date: '2024-07-12', status: 'Failed' },
];


export const PRICING_TIERS: PricingTier[] = [
  { 
    name: 'Free', 
    price: '$0', 
    features: ['Up to 2 bookings/month', 'Basic features', 'Email support'], 
    isFeatured: false, 
  },
  { 
    name: 'Standard', 
    price: '$9.99', 
    features: ['Unlimited bookings', 'Branded QR & links', 'Reminders & notifications'], 
    isFeatured: true, 
    priceId: 'price_1SPRTBEkGVDtzf9lmJhIBEwQ'
  },
  { 
    name: 'Premium', 
    price: '$19.99', 
    features: ['Multiple staff/locations', 'Advanced analytics', 'Priority support'], 
    isFeatured: false,
    priceId: 'price_1SPRYbEkGVDtzf9ljYOVZHGm'
  },
];

// --- ICON COMPONENTS ---
export const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 200 50" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.48 40.84V10.12H21.96C24.48 10.12 26.58 10.5 28.26 11.26C29.94 12 31.2 13.1 32.04 14.56C32.92 16.02 33.36 17.82 33.36 19.96C33.36 22.26 32.88 24.16 31.92 25.66C30.96 27.16 29.62 28.26 27.9 28.96L34.2 40.84H26.88L21.48 29.56H13.48ZM20.76 22.72C21.84 22.72 22.7 22.4 23.34 21.76C23.98 21.12 24.3 20.18 24.3 18.94C24.3 17.7 23.98 16.76 23.34 16.12C22.7 15.48 21.84 15.16 20.76 15.16H13.48V22.72H20.76Z" className="fill-black dark:fill-white"/>
    <text x="40" y="35" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="bold" className="fill-black dark:fill-white">
      Appoint
    </text>
    <text x="145" y="35" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="bold" fill="#3b82f6">
      4Me
    </text>
  </svg>
);
export const CalendarIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /> </svg> );
export const UsersIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm6-11a4 4 0 11-8 0 4 4 0 018 0z" /> </svg> );
export const DollarSignIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V6m0 12v-2m-3-6H6m12 0h-3" /> </svg> );
export const ChartBarIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /> </svg> );
export const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M19 3v4M17 5h4M12 3v18M3 12h18M5 21v-4M3 19h4M19 21v-4M17 19h4" /> </svg> );
export const DashboardIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> );
export const ServicesIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg> );
export const ClientsIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.124-1.282-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.124-1.282.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>);
export const SettingsIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> );
export const LogoutIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg> );
export const CheckIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> );
export const BellIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>);
export const SunIcon: React.FC<{ className?: string }> = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>);
export const MoonIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>);
export const TrashIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>);
export const EditIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>);
export const EmailIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>);
export const PlusIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>);
export const PaymentsIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>);
export const SchedulingIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18M-4.5 12h22.5" /></svg> );
export const PaymentsFeatureIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 21z" /></svg> );
export const QrIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.5A.75.75 0 014.5 3.75h4.5a.75.75 0 01.75.75v4.5a.75.75 0 01-.75.75h-4.5a.75.75 0 01-.75-.75v-4.5zM3.75 15A.75.75 0 014.5 14.25h4.5a.75.75 0 01.75.75v4.5a.75.75 0 01-.75.75h-4.5a.75.75 0 01-.75-.75v-4.5zM15 3.75A.75.75 0 0014.25 3h-4.5a.75.75 0 00-.75.75v4.5a.75.75 0 00.75.75h4.5a.75.75 0 00.75-.75v-4.5zM15 15h4.5v4.5h-4.5V15z" /></svg> );
export const RemindersIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" /></svg> );
export const StripeLogo: React.FC<{ className?: string }> = ({ className }) => ( <svg className={className} width="100" height="40" viewBox="0 0 100 40"><path d="M83.43 20.19c0-5.32 4.23-7.4 8.7-7.4 2.45 0 4.3.5 5.92 1.25V6.7c-1.9-.8-4.4-1.3-7.4-1.3-8.83 0-15.9 4.83-15.9 14.12 0 11.75 11.4 11.2 16.9 8.2l-.7-4.1c-4.93 2.5-10.2-1.3-10.2-6.52zm-67.6-1.7c0-2.4 1.8-3.4 3.9-3.4 3.32 0 5.8 2.3 5.8 5.8 0 2.3-1.8 3.4-3.9 3.4-3.22 0-5.8-2.3-5.8-5.8zm23.6 0c0-2.4 1.8-3.4 3.9-3.4 3.32 0 5.8 2.3 5.8 5.8 0 2.3-1.8 3.4-3.9 3.4-3.22 0-5.8-2.3-5.8-5.8zM0 20.3h8.4v14.4H0V20.3zm50.3-1.8c0-5.8-3.9-9.1-9.9-9.1-6.1 0-10 3.3-10 9.1s4 9.1 10 9.1c6 0 9.9-3.3 9.9-9.1zm-24.1 0c0-5.8-3.9-9.1-9.9-9.1-6.1 0-10 3.3-10 9.1s4 9.1 10 9.1c6 0 9.9-3.3 9.9-9.1z" fill="#fff"/></svg> );
export const PayPalLogo: React.FC<{ className?: string }> = ({ className }) => ( <svg className={className} width="100" height="40" viewBox="0 0 100 40"><path d="M12.1 27.2c-.1-.7-.1-1.3-.1-1.3 0-.1.1-.2.2-.2H18c.1 0 .2.1.2.2 0 0 .1 2.3 1 2.3 1 0 1-1 1-1.6 0-1.9-2.2-2.3-3.7-2.6-2.5-.5-4-1.3-4-3.5 0-2 1.4-3.3 3.6-3.3 1.2 0 2.2.3 2.9.6.1.1.2.2.2.3l-1 4.1c0 .1-.1.2-.2.2-.5-.2-1-.4-1.6-.4-.7 0-1.1.4-1.1.9s.4.8 1.1.9c2.3.5 3.7 1.3 3.7 3.5 0 2.2-1.6 3.5-3.9 3.5-1.7 0-2.9-.5-3.6-.8-.1 0-.2-.1-.2-.2l1-4.1zM28.3 27c-.6.4-1.3.6-2.2.6-2.2 0-3.6-1.5-3.6-3.5 0-2.2 1.5-3.5 3.6-3.5 1 0 1.6.3 2.2.6l-1 4.2c.1.2-.1.3-.2.2zm1-5.7c-.7-.5-1.6-.8-2.8-.8-2.9 0-4.7 1.9-4.7 4.5s1.8 4.5 4.7 4.5c1.2 0 2.1-.3 2.8-.8l.4-1.7s.1-.2-.1-.3l-3.3-1.1c-.1 0-.2 0-.2.1l-.3 1.1c-.3.1-.7.2-1.1.2-1.2 0-1.9-.8-1.9-1.9v-.1c0-.1.1-.2.2-.2l3.8-.4c.1 0 .2.1.2.2l.6 2.4zM36.1 27c-.6.4-1.3.6-2.2.6-2.2 0-3.6-1.5-3.6-3.5 0-2.2 1.5-3.5 3.6-3.5 1 0 1.6.3 2.2.6l-1 4.2c.1.2-.1.3-.2.2zm1-5.7c-.7-.5-1.6-.8-2.8-.8-2.9 0-4.7 1.9-4.7 4.5s1.8 4.5 4.7 4.5c1.2 0 2.1-.3 2.8-.8l.4-1.7s.1-.2-.1-.3l-3.3-1.1c-.1 0-.2 0-.2.1l-.3 1.1c-.3.1-.7.2-1.1.2-1.2 0-1.9-.8-1.9-1.9v-.1c0-.1.1-.2.2-.2l3.8-.4c.1 0 .2.1.2.2l.6 2.4zM53.3 16.5h-4.3c-.1 0-.2.1-.2.2l-5 13.9c0 .1.1.2.2.2h4.3c.1 0 .2-.1.2-.2l1-2.8c0-.1.1-.2.2-.2h4.2c.1 0 .2.1.2.2l1 2.8c0 .1.1.2.2.2h3.6c.1 0 .2-.1.1-.2l-5-13.9c0-.1-.1-.2-.2-.2zm-3.1 8.5h-2.3l1.1-3.2.1-.2c0-.1.1-.1.1 0l1.1 3.2c.1.2-.1.2-.1.2zM60.1 21.3c0-2.9 1.9-4.8 4.6-4.8s4.6 1.9 4.6 4.8-1.9 4.8-4.6 4.8-4.6-1.9-4.6-4.8zm7.8 0c0-1.9-.9-3.1-3.2-3.1s-3.2 1.2-3.2 3.1.9 3.1 3.2 3.1 3.2-1.2 3.2-3.1zM79.2 16.5c-.1 0-.2.1-.2.2L74 25.1v5.5c0 .1.1.2.2.2h4.2c.1 0 .2-.1.2-.2v-5.5l-1.3-3.6c0-.1 0-.1.1-.1l3.5 3.7c.1.1.2.1.2 0l1.6-4.2c.1-.2 0-.3-.2-.2l-3.8 2c0-.1-.1-.1-.1-.2l-1.6-4.3c0-.1-.1-.2-.2-.2z" fill="#fff"/><path d="M89.3 27.2c-.1-.7-.1-1.3-.1-1.3 0-.1.1-.2.2-.2h5.6c.1 0 .2.1.2.2 0 0 .1 2.3 1 2.3s1-1 1-1.6c0-1.9-2.2-2.3-3.7-2.6-2.5-.5-4-1.3-4-3.5 0-2 1.4-3.3 3.6-3.3 1.2 0 2.2.3 2.9.6.1.1.2.2.2.3l-1 4.1c0 .1-.1.2-.2.2-.5-.2-1-.4-1.6-.4-.7 0-1.1.4-1.1.9s.4.8 1.1.9c2.3.5 3.7 1.3 3.7 3.5 0 2.2-1.6 3.5-3.9 3.5-1.7 0-2.9-.5-3.6-.8-.1 0-.2-.1-.2-.2l1-4.1z" fill="#fff"/></svg> );
export const CashAppLogo: React.FC<{ className?: string }> = ({ className }) => ( <svg className={className} width="100" height="40" viewBox="0 0 100 40"><path d="M50 0C22.4 0 0 22.4 0 50s22.4 50 50 50 50-22.4 50-50S77.6 0 50 0zm22.9 66.9c-2.4 2.8-5.9 4.5-9.6 4.5-6.7 0-12.2-4.1-14.2-10.1l-6.1 2.2c-1.1.4-2.3-.2-2.7-1.3l-4.5-12.6c-.4-1.1.2-2.3 1.3-2.7l6.1-2.2c5.1-14.2 19.3-22.9 33.5-17.8 14.2 5.1 22.9 19.3 17.8 33.5-3.3 9.2-11.4 15.6-20.9 16.5zM63.3 36.7c-3.3-1.2-6.9.1-8.1 3.4s.1 6.9 3.4 8.1 6.9-.1 8.1-3.4-.1-6.9-3.4-8.1z" fill="#fff"/></svg> );
export const ApplePayLogo: React.FC<{ className?: string }> = ({ className }) => ( <svg className={className} width="100" height="40" viewBox="0 0 100 40"><path d="M50.4 17.5c-3.8 0-6.8 3-6.9 6.9h13.7c.1-3.9-2.9-6.9-6.8-6.9zm-7.6 11.5c-4.4.1-8.3-3.3-8.4-7.8.1-4.5 3.8-8.1 8.3-8.1 4.4 0 7.9 3.2 8.3 7.3h-19c-.1-5.9 4.6-10.8 10.6-10.8 5.9 0 10.1 4.1 10.6 9.6h3.4c.1-.1 0 0 0 0 .1-6.9-5.1-12.9-12.7-12.9-6.3.1-11.6 4.7-12.6 10.8-.2.9-.3 1.8-.3 2.7 0 7.9 6.4 14.3 14.3 14.3 5.4 0 10-3 12.3-7.5h-3.4c-1.8 2.5-4.8 4.2-8.1 4.2zM21.2 12.8h3.5v22.2h-3.5V12.8zM9.9 12.8H14l5.2 15.8 5.2-15.8h4.1v22.2h-3.5V17.7l-4.2 13.9h-3.2L13.4 17.7v17.3H9.9V12.8zM65.1 28.5c-3.1 0-5.3-2.2-5.3-5.2s2.2-5.2 5.3-5.2 5.3 2.2 5.3 5.2-2.3 5.2-5.3 5.2zm0-13.6c-4.9 0-8.5 3.6-8.5 8.4s3.6 8.4 8.5 8.4 8.5-3.6 8.5-8.4-3.6-8.4-8.5-8.4zM86.1 12.8l-7.7 22.2h-3.8l-7.7-22.2h4.1l5.8 17.6 5.8-17.6h3.5z" fill="#fff"/></svg> );
export const GooglePayLogo: React.FC<{ className?: string }> = ({ className }) => ( <svg className={className} width="100" height="40" viewBox="0 0 100 40"><path d="M21.6 17.3v5.1h12.1c-.2 2.6-3.2 8.4-12.1 8.4-7.3 0-13.2-6-13.2-13.3s5.9-13.3 13.2-13.3c4.2 0 6.9 1.8 8.5 3.3l4-4C30.6 3.2 26.6 1 21.6 1 10.2 1 1 10.2 1 21.5S10.2 42 21.6 42c12.2 0 18.6-8.4 18.6-18.9 0-1.2-.1-2.4-.3-3.6H21.6zM70.8 21.5l-6-6-6 6-6-6-6 6v15h30V21.5z" fill="#fff"/></svg> );
export const FacebookIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg> );
export const InstagramIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.85s.012-3.584.07-4.85c.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.359 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.947s-.014-3.667-.072-4.947c-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z"/></svg> );
export const ExportIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg> );
export const SidebarOpenIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg> );
export const SidebarCloseIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg> );