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
  availableDays: string[]; // e.g., ['Monday', 'Tuesday']
}

export interface Appointment {
  id: string;
  clientId: string;
  clientName: string;
  serviceId: string;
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
    notes: string;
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

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface BusinessProfile {
  name: string;
  phone: string;
  address: string;
  slug: string;
}
