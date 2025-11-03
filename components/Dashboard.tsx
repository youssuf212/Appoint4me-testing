import React, { useState, useEffect } from 'react';
import GlassCard from './common/GlassCard';
import AiAssistant from './AiAssistant';
import { CalendarIcon, UsersIcon, DollarSignIcon, ChartBarIcon, MOCK_APPOINTMENTS } from '../constants';
import type { Appointment } from '../types';

const StatCard: React.FC<{ icon: React.ElementType; title: string; value: string; change: string; }> = ({ icon: Icon, title, value, change }) => (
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
    <p className="text-sm text-green-500 dark:text-green-400 mt-2">{change}</p>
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

const AnalyticsChart: React.FC = () => {
    const data = [ { day: 'Mon', revenue: 250 }, { day: 'Tue', revenue: 400 }, { day: 'Wed', revenue: 150 }, { day: 'Thu', revenue: 500 }, { day: 'Fri', revenue: 800 }, { day: 'Sat', revenue: 600 }, { day: 'Sun', revenue: 300 } ];
    const maxRevenue = Math.max(...data.map(d => d.revenue));
    return (
        <GlassCard>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Weekly Revenue</h2>
            <div className="flex justify-between items-end h-48">
                {data.map(d => (
                    <div key={d.day} className="flex flex-col items-center w-1/7">
                        <div className="text-sm text-blue-500 font-bold">${d.revenue}</div>
                        <div className="w-8 bg-blue-500/20 rounded-t-md mt-2 transition-all duration-300" style={{ height: `${(d.revenue / maxRevenue) * 100}%` }}></div>
                        <div className="text-xs font-bold text-gray-500 dark:text-gray-400 mt-1">{d.day}</div>
                    </div>
                ))}
            </div>
        </GlassCard>
    );
}

const WeeklyCalendar: React.FC = () => {
    const [appointments, setAppointments] = useState<Appointment[]>(MOCK_APPOINTMENTS);
    const [draggingAppointmentId, setDraggingAppointmentId] = useState<string | null>(null);
    const [dropHighlight, setDropHighlight] = useState<string | null>(null);

    const handleDrop = (day: Date) => {
        if (draggingAppointmentId) {
            setAppointments(prev => prev.map(app => {
                if (app.id === draggingAppointmentId) {
                    const newDate = new Date(day);
                    newDate.setHours(app.date.getHours(), app.date.getMinutes());
                    return { ...app, date: newDate };
                }
                return app;
            }));
        }
        setDraggingAppointmentId(null);
        setDropHighlight(null);
    }

    const today = new Date();
    const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
    const days = Array.from({ length: 7 }).map((_, i) => {
        const date = new Date(startOfWeek);
        date.setDate(date.getDate() + i);
        return date;
    });

    const appointmentsByDay: Record<string, Appointment[]> = appointments.reduce((acc, app) => {
        const dayKey = app.date.toDateString();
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
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => handleDrop(day)}
                        onDragEnter={() => setDropHighlight(day.toDateString())}
                        onDragLeave={() => setDropHighlight(null)}
                    >
                        <div className="font-bold text-center">{day.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 text-center mb-2">{day.getDate()}</div>
                        <div className="space-y-1 overflow-y-auto">
                            {(appointmentsByDay[day.toDateString()] || []).map(app => (
                                <div 
                                    key={app.id}
                                    draggable="true"
                                    onDragStart={() => setDraggingAppointmentId(app.id)}
                                    className={`bg-blue-500/20 text-blue-800 dark:text-blue-300 text-xs p-1 rounded cursor-grab ${draggingAppointmentId === app.id ? 'opacity-50' : ''}`}
                                >
                                    {app.serviceName.substring(0, 10)}...
                                    <div className="font-semibold">{app.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </GlassCard>
    )
}

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Welcome back, here's your business snapshot.</p>
        </div>
        <Clock />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={CalendarIcon} title="Upcoming Appointments" value="5" change="+2 from yesterday" />
        <StatCard icon={UsersIcon} title="New Clients" value="12" change="+5% this week" />
        <StatCard icon={DollarSignIcon} title="Monthly Revenue" value="$2,450" change="+15% this month" />
        <StatCard icon={ChartBarIcon} title="Conversion Rate" value="68%" change="+1.2% this week" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-3 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <WeeklyCalendar />
        </div>
        <div className="lg:col-span-2">
            <AnalyticsChart />
        </div>
        <AiAssistant />
      </div>
    </div>
  );
};

export default Dashboard;
