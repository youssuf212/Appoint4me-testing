export interface Category {
  id: string;
  name: string;
}

export interface Service {
  id:string;
  name: string;
  description: string;
  duration: number; // in minutes
  price: number;
  categoryId: string;
}

export interface Appointment {
  id: string;
  clientName: string;
  serviceName: string;
  date: Date;
  duration: number; // in minutes
}

export interface PricingTier {
  name: string;
  price: string;
  features: string[];
  isFeatured: boolean;
  priceId?: string; // Added for Stripe integration
}

export interface Client {
    id: string;
    name: string;
    email: string;
    joinDate: string;
    totalAppointments: number;
}

export interface Staff {
    id: string;
    name: string;
    role: 'Admin' | 'Staff';
}

export interface Notification {
    id: string;
    text: string;
    time: string;
    read: boolean;
}

export interface Insight {
  title: string;
  description: string;
}

export interface Transaction {
    id: string;
    clientName: string;
    amount: number;
    date: string;
    status: 'Completed' | 'Pending' | 'Failed';
}