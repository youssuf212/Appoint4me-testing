import React, { useState, useEffect, useMemo } from 'react';
import GlassCard from './common/GlassCard';
import AiAssistant from './AiAssistant';
import Modal from './common/Modal';
import { CalendarIcon, UsersIcon, DollarSignIcon, ChartBarIcon, PlusIcon } from '../constants';
import type { Appointment, Client, Service } from '../types';
import { useToast } from '../contexts/ToastContext';


const StatCard: React.FC<{ icon: React.ElementType; title: string; value: string; change?: string; }> = ({ icon: Icon, title, value, change }) => (
  <GlassCard>
    <div className="flex items-center">
      <div className="p-3 bg-blue-500/20 rounded-lg mr-4">
        <Icon className="w-6 h-6 text-blue-400" />
      </div>
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
      </div>
    </div>
    {change && <p className="text-sm text-green-500 dark:text-green-400 mt-2">{change}</p>}
  </GlassCard>
);

const Clock: React.FC = () => {
    const [time, setTime] = useState(new Date());
    useEffect(() => {
        const timerId = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timerId);
    }, []);
    return <div className="text-lg font-medium text-gray-500 dark:text-gray-400">{time.toLocaleTimeString()}</div>
}

const AnalyticsChart: React.FC<{ appointments: Appointment[] }> = ({ appointments }) => {
    const data = useMemo(() => {
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const revenueByDay = Array(7).fill(0);
        const today = new Date();
        const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));

        appointments.forEach(app => {
            // FIX: app.date can be a string from localStorage, so convert to Date object
            const appDate = new Date(app.date);
            const dayIndex = appDate.getDay();
            // simple check if appointment is in current week
            if (appDate >= startOfWeek) { 
              // A real app would need service price lookup
              revenueByDay[dayIndex] += 100; // Placeholder price
            }
        });
        return days.map((day, i) => ({ day, revenue: revenueByDay[i]}));

    }, [appointments]);
    const maxRevenue = Math.max(...data.map(d => d.revenue), 1); // Avoid division by zero
    return (
        <GlassCard>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Weekly Revenue</h2>
            <div className="flex justify-between items-end h-48">
                {data.map(d => (
                    <div key={d.day} className="flex flex-col items-center w-1/7">
                        <div className="text-sm text-blue-500 font-bold">${d.revenue}</div>
                        <div className="w-8 bg-blue-500/20 rounded-t-md mt-2 transition-all duration-300 hover:bg-blue-500/40" style={{ height: `${(d.revenue / maxRevenue) * 100}%` }}></div>
                        <div className="text-xs font-bold text-gray-500 dark:text-gray-400 mt-1">{d.day}</div>
                    </div>
                ))}
            </div>
        </GlassCard>
    );
}

const WeeklyCalendar: React.FC<{appointments: Appointment[], setAppointments: (apps: Appointment[]) => void}> = ({ appointments, setAppointments }) => {
    const [draggingAppointmentId, setDraggingAppointmentId] = useState<string | null>(null);
    const [dropHighlight, setDropHighlight] = useState<string | null>(null);

    const handleDrop = (day: Date) => {
        if (draggingAppointmentId) {
            setAppointments(appointments.map(app => {
                if (app.id === draggingAppointmentId) {
                    const newDate = new Date(day);
                    // FIX: app.date can be a string from localStorage, so convert to Date object
                    const appDate = new Date(app.date);
                    newDate.setHours(appDate.getHours(), appDate.getMinutes());
                    return { ...app, date: newDate };
                }
                return app;
            }));
        }
        setDraggingAppointmentId(null);
        setDropHighlight(null);
    }

    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    
    const days = Array.from({ length: 7 }).map((_, i) => {
        const date = new Date(startOfWeek);
        date.setDate(date.getDate() + i);
        return date;
    });

    const appointmentsByDay: Record<string, Appointment[]> = appointments.reduce((acc, app) => {
        // FIX: app.date can be a string from localStorage, so convert to Date object
        const dayKey = new Date(app.date).toDateString();
        if (!acc[dayKey]) acc[dayKey] = [];
        acc[dayKey].push(app);
        return acc;
    }, {} as Record<string, Appointment[]>);

    return (
        <GlassCard className="lg:col-span-3">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">This Week's Schedule</h2>
            <div className="grid grid-cols-7 gap-2">
                {days.map(day => (
                    <div 
                        key={day.toISOString()} 
                        className={`border border-black/10 dark:border-white/10 rounded-lg p-2 h-56 flex flex-col transition-colors duration-200 ${dropHighlight === day.toDateString() ? 'bg-blue-500/20' : ''}`}
                        onDragOver={(e) => {e.preventDefault(); setDropHighlight(day.toDateString());}}
                        onDrop={() => handleDrop(day)}
                        onDragLeave={() => setDropHighlight(null)}
                    >
                        <div className="font-bold text-center">{day.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 text-center mb-2">{day.getDate()}</div>
                        <div className="space-y-1 overflow-y-auto pr-1">
                            {/* FIX: app.date can be a string from localStorage, so convert to Date object for sorting */}
                            {(appointmentsByDay[day.toDateString()] || []).sort((a,b) => {
                                // FIX: Explicitly get time values to ensure numeric subtraction for sorting, resolving potential type errors.
                                const timeA = new Date(a.date).getTime();
                                const timeB = new Date(b.date).getTime();
                                return timeA - timeB;
                            }).map(app => (
                                <div 
                                    key={app.id}
                                    draggable="true"
                                    onDragStart={() => setDraggingAppointmentId(app.id)}
                                    className={`bg-blue-500/20 text-blue-800 dark:text-blue-300 text-xs p-1 rounded cursor-grab ${draggingAppointmentId === app.id ? 'opacity-50' : ''}`}
                                >
                                    {app.clientName.split(' ')[0]} - {app.serviceName.substring(0, 10)}...
                                    {/* FIX: app.date can be a string from localStorage, so convert to Date object */}
                                    <div className="font-semibold">{new Date(app.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </GlassCard>
    )
}

const QuickAddAppointmentForm: React.FC<{
    clients: Client[];
    services: Service[];
    onSave: (appointment: Appointment) => void;
    onCancel: () => void;
}> = ({ clients, services, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        clientId: clients[0]?.id || '',
        serviceId: services[0]?.id || '',
        date: new Date().toISOString().slice(0, 16),
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const client = clients.find(c => c.id === formData.clientId);
        const service = services.find(s => s.id === formData.serviceId);
        if (client && service) {
            const newAppointment: Appointment = {
                id: `app_${new Date().getTime()}`,
                clientId: client.id,
                clientName: client.name,
                serviceId: service.id,
                serviceName: service.name,
                date: new Date(formData.date),
                duration: service.duration,
            };
            onSave(newAppointment);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">Client</label>
                <select value={formData.clientId} onChange={e => setFormData({ ...formData, clientId: e.target.value })} className="mt-1 block w-full bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                    {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">Service</label>
                <select value={formData.serviceId} onChange={e => setFormData({ ...formData, serviceId: e.target.value })} className="mt-1 block w-full bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                    {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">Date & Time</label>
                <input type="datetime-local" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} className="mt-1 block w-full bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
            </div>
            <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={onCancel} className="bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-gray-900 dark:text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300">Cancel</button>
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300">Add Appointment</button>
            </div>
        </form>
    );
}

const Dashboard: React.FC<{ 
    appointments: Appointment[]; 
    clients: Client[]; 
    services: Service[];
    setAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
}> = ({ appointments, clients, services, setAppointments }) => {
  const { addToast } = useToast();
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);

  // FIX: Explicitly convert date strings from localStorage to Date objects and compare timestamps for safety.
  const upcomingAppointments = useMemo(() => appointments.filter(a => new Date(a.date).getTime() >= new Date().getTime()).length, [appointments]);
  const newClientsThisMonth = useMemo(() => clients.filter(c => new Date(c.joinDate).getMonth() === new Date().getMonth()).length, [clients]);
  
  const mostPopularService = useMemo(() => {
    if (appointments.length === 0) return 'N/A';
    const serviceCounts = appointments.reduce((acc, curr) => {
        acc[curr.serviceName] = (acc[curr.serviceName] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);
    return Object.entries(serviceCounts).sort((a,b) => b[1] - a[1])[0][0];
  }, [appointments]);

  const handleSaveAppointment = (appointment: Appointment) => {
    setAppointments(prev => [...prev, appointment]);
    setIsQuickAddOpen(false);
    addToast('Appointment added successfully!', 'success');
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Welcome back, here's your business snapshot.</p>
        </div>
        <div className="flex items-center gap-4">
            <Clock />
            <button onClick={() => setIsQuickAddOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 flex items-center gap-2">
                <PlusIcon className="w-5 h-5"/>
                Quick Add
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={CalendarIcon} title="Upcoming Appointments" value={upcomingAppointments.toString()} />
        <StatCard icon={UsersIcon} title="New Clients (Month)" value={newClientsThisMonth.toString()} />
        <StatCard icon={DollarSignIcon} title="Most Popular Service" value={mostPopularService} />
        <StatCard icon={ChartBarIcon} title="Total Clients" value={clients.length.toString()} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-3">
            <WeeklyCalendar appointments={appointments} setAppointments={setAppointments} />
        </div>
        <div className="lg:col-span-2">
            <AnalyticsChart appointments={appointments} />
        </div>
        <AiAssistant appointments={appointments} services={services} />
      </div>

      <Modal isOpen={isQuickAddOpen} onClose={() => setIsQuickAddOpen(false)} title="Quick Add Appointment">
          <QuickAddAppointmentForm clients={clients} services={services} onSave={handleSaveAppointment} onCancel={() => setIsQuickAddOpen(false)} />
      </Modal>
    </div>
  );
};

export default Dashboard;