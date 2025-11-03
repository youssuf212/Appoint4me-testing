import React, { useState, useMemo } from 'react';
import GlassCard from './common/GlassCard';
import Modal from './common/Modal';
import { MOCK_CLIENTS, EditIcon, EmailIcon, PlusIcon, TrashIcon } from '../constants';
import type { Client } from '../types';

const ClientForm: React.FC<{ client: Partial<Client> | null; onSave: (client: Client) => void; onCancel: () => void; }> = ({ client, onSave, onCancel }) => {
    const [formData, setFormData] = useState(client || { name: '', email: ''});
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            ...formData,
            id: formData.id || `c_${new Date().getTime()}`,
            joinDate: formData.joinDate || new Date().toISOString().split('T')[0],
            totalAppointments: formData.totalAppointments || 0
        } as Client);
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
            <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={onCancel} className="bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-gray-900 dark:text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300">Cancel</button>
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300">Save Client</button>
            </div>
        </form>
    )
}

const ClientsPage: React.FC = () => {
    const [clients, setClients] = useState<Client[]>(MOCK_CLIENTS);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingClient, setEditingClient] = useState<Partial<Client> | null>(null);

    const handleAddNew = () => {
        setEditingClient({});
        setIsModalOpen(true);
    }

    const handleEdit = (client: Client) => {
        setEditingClient(client);
        setIsModalOpen(true);
    }

    const handleSave = (client: Client) => {
        if (clients.some(c => c.id === client.id)) {
            setClients(clients.map(c => c.id === client.id ? client : c));
        } else {
            setClients([...clients, client]);
        }
        setIsModalOpen(false);
        setEditingClient(null);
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
                    <button onClick={handleAddNew} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 flex items-center gap-2">
                        <PlusIcon className="w-5 h-5"/>
                        Add Client
                    </button>
                </div>
            </div>

            <GlassCard>
                <div className="overflow-x-auto">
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
                                <tr key={client.id} className="border-b border-black/5 dark:border-white/5 last:border-b-0">
                                    <td className="p-4 font-semibold text-gray-900 dark:text-white">{client.name}</td>
                                    <td className="p-4 text-gray-600 dark:text-gray-300">{client.email}</td>
                                    <td className="p-4 text-gray-600 dark:text-gray-300">{client.joinDate}</td>
                                    <td className="p-4 text-gray-600 dark:text-gray-300 font-bold text-center">{client.totalAppointments}</td>
                                    <td className="p-4 text-right">
                                        <div className="flex justify-end items-center gap-3">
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
                </div>
            </GlassCard>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingClient?.id ? "Edit Client" : "Add New Client"}>
                <ClientForm client={editingClient} onSave={handleSave} onCancel={() => setIsModalOpen(false)} />
            </Modal>
        </div>
    );
};

export default ClientsPage;
