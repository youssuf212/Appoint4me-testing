import React, { useState, useMemo } from 'react';
import GlassCard from './common/GlassCard';
import Modal from './common/Modal';
import { EditIcon, EmailIcon, PlusIcon, UsersIcon } from '../constants';
import type { Client, Appointment } from '../types';
import { useToast } from '../contexts/ToastContext';

const ClientForm: React.FC<{ client: Partial<Client> | null; onSave: (client: Client) => void; onCancel: () => void; }> = ({ client, onSave, onCancel }) => {
    const [formData, setFormData] = useState(client || { name: '', email: '', notes: ''});
    const [isLoading, setIsLoading] = useState(false);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate async save
        setTimeout(() => {
            onSave({
                ...formData,
                id: formData.id || `c_${new Date().getTime()}`,
                joinDate: formData.joinDate || new Date().toISOString().split('T')[0],
                totalAppointments: formData.totalAppointments || 0,
                notes: formData.notes || '',
            } as Client);
            setIsLoading(false);
        }, 500);
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Full Name</label>
                <input type="text" name="name" id="name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required className="mt-1 block w-full bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
            </div>
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Email Address</label>
                <input type="email" name="email" id="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required className="mt-1 block w-full bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
            </div>
             <div>
                <label htmlFor="notes" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Notes</label>
                <textarea name="notes" id="notes" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} rows={3} className="mt-1 block w-full bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
            </div>
            <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={onCancel} className="bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-gray-900 dark:text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300">Cancel</button>
                <button type="submit" disabled={isLoading} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 disabled:bg-blue-800 disabled:cursor-not-allowed">
                    {isLoading ? 'Saving...' : 'Save Client'}
                </button>
            </div>
        </form>
    )
}

const ClientDetailModal: React.FC<{ client: Client; appointments: Appointment[]; onClose: () => void; }> = ({ client, appointments, onClose }) => {
    // FIX: Convert date strings from localStorage to Date objects for safe sorting.
    const clientAppointments = appointments.filter(a => a.clientId === client.id).sort((a, b) => {
        // FIX: Explicitly get time values to ensure numeric subtraction for sorting.
        const timeB = new Date(b.date).getTime();
        const timeA = new Date(a.date).getTime();
        return timeB - timeA;
    });

    return (
        <Modal isOpen={!!client} onClose={onClose} title={client.name}>
            <div className="space-y-4">
                <p><span className="font-semibold">Email:</span> {client.email}</p>
                <p><span className="font-semibold">Joined:</span> {client.joinDate}</p>
                <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Notes:</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 p-2 bg-black/5 dark:bg-white/5 rounded-md min-h-[50px]">
                        {client.notes || 'No notes for this client.'}
                    </p>
                </div>
                <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white mb-2">Appointment History ({clientAppointments.length})</h4>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                        {clientAppointments.length > 0 ? clientAppointments.map(app => (
                            <div key={app.id} className="p-2 bg-black/5 dark:bg-white/5 rounded-md text-sm">
                                <p className="font-semibold">{app.serviceName}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(app.date).toLocaleString()}</p>
                            </div>
                        )) : <p className="text-sm text-gray-500 dark:text-gray-400">No appointments yet.</p>}
                    </div>
                </div>
            </div>
        </Modal>
    )
}

interface ClientsPageProps {
    clients: Client[];
    setClients: React.Dispatch<React.SetStateAction<Client[]>>;
    appointments: Appointment[];
}

const ClientsPage: React.FC<ClientsPageProps> = ({ clients, setClients, appointments }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [editingClient, setEditingClient] = useState<Partial<Client> | null>(null);
    const [viewingClient, setViewingClient] = useState<Client | null>(null);
    const { addToast } = useToast();

    const handleAddNew = () => {
        setEditingClient({});
        setIsFormModalOpen(true);
    }

    const handleEdit = (client: Client) => {
        setEditingClient(client);
        setIsFormModalOpen(true);
    }

    const handleSave = (client: Client) => {
        if (clients.some(c => c.id === client.id)) {
            setClients(clients.map(c => c.id === client.id ? client : c));
            addToast("Client updated successfully!", "success");
        } else {
            setClients([...clients, client]);
            addToast("Client added successfully!", "success");
        }
        setIsFormModalOpen(false);
        setEditingClient(null);
    }

    const handleExportCSV = () => {
        const headers = ['id', 'name', 'email', 'joinDate', 'totalAppointments', 'notes'];
        const csvContent = "data:text/csv;charset=utf-8," 
            + headers.join(",") + "\n"
            + clients.map(c => headers.map(header => `"${c[header as keyof Client]}"`).join(",")).join("\n");
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "clients.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        addToast("Client data exported.", "info");
    }

    const filteredClients = useMemo(() => {
        return clients.filter(client => 
            client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            client.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [clients, searchTerm]);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center gap-4 flex-wrap">
                <div>
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Clients</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">View and manage your client list.</p>
                </div>
                <div className="flex items-center gap-4">
                    <input 
                        type="text" 
                        placeholder="Search clients..." 
                        value={searchTerm} 
                        onChange={e => setSearchTerm(e.target.value)} 
                        className="w-64 bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" 
                    />
                    <button onClick={handleExportCSV} className="bg-white/10 hover:bg-white/20 text-gray-800 dark:text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300">Export</button>
                    <button onClick={handleAddNew} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 flex items-center gap-2">
                        <PlusIcon className="w-5 h-5"/>
                        Add Client
                    </button>
                </div>
            </div>

            <GlassCard>
                <div className="overflow-x-auto">
                    {filteredClients.length > 0 ? (
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-black/10 dark:border-white/10">
                                    <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400">Name</th>
                                    <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400">Email</th>
                                    <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400">Join Date</th>
                                    <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400 text-center">Appointments</th>
                                    <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredClients.map(client => (
                                    <tr key={client.id} className="border-b border-black/5 dark:border-white/5 last:border-b-0 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer" onClick={() => setViewingClient(client)}>
                                        <td className="p-4 font-semibold text-gray-900 dark:text-white">{client.name}</td>
                                        <td className="p-4 text-gray-600 dark:text-gray-300">{client.email}</td>
                                        <td className="p-4 text-gray-600 dark:text-gray-300">{client.joinDate}</td>
                                        <td className="p-4 text-gray-600 dark:text-gray-300 font-bold text-center">{client.totalAppointments}</td>
                                        <td className="p-4 text-right">
                                            <div className="flex justify-end items-center gap-3" onClick={e => e.stopPropagation()}>
                                                <a href={`mailto:${client.email}`} className="text-gray-400 hover:text-blue-500 transition-colors">
                                                    <EmailIcon className="w-5 h-5" />
                                                </a>
                                                <button onClick={() => handleEdit(client)} className="text-gray-400 hover:text-blue-500 transition-colors">
                                                    <EditIcon className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="text-center py-16">
                            <UsersIcon className="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">No Clients Found</h3>
                            <p className="text-gray-500 dark:text-gray-400 mt-1">Click "Add Client" to get started.</p>
                        </div>
                    )}
                </div>
            </GlassCard>
            <Modal isOpen={isFormModalOpen} onClose={() => setIsFormModalOpen(false)} title={editingClient?.id ? "Edit Client" : "Add New Client"}>
                <ClientForm client={editingClient} onSave={handleSave} onCancel={() => setIsFormModalOpen(false)} />
            </Modal>
            {viewingClient && <ClientDetailModal client={viewingClient} appointments={appointments} onClose={() => setViewingClient(null)} />}
        </div>
    );
};

export default ClientsPage;