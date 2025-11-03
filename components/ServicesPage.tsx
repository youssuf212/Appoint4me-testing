import React, { useState, useMemo } from 'react';
import GlassCard from './common/GlassCard';
import Modal from './common/Modal';
import { TrashIcon, EditIcon, PlusIcon, CheckIcon, ServicesIcon } from '../constants';
import type { Service, Category } from '../types';
import { useToast } from '../contexts/ToastContext';

const ServiceItem: React.FC<{ service: Service; onSelect: (service: Service) => void; onDelete: (service: Service) => void; }> = ({ service, onSelect, onDelete }) => (
  <div className="p-4 bg-black/5 dark:bg-white/5 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 transition-all duration-200 group">
    <div className="flex justify-between items-center">
        <div onClick={() => onSelect(service)} className="cursor-pointer flex-grow">
            <h3 className="font-bold text-gray-900 dark:text-white">{service.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{service.duration} min</p>
        </div>
        <div className="flex items-center">
            <p className="text-lg font-semibold text-blue-500 dark:text-blue-400 mr-4">${service.price}</p>
            <button onClick={() => onDelete(service)} className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <TrashIcon className="w-5 h-5" />
            </button>
        </div>
    </div>
  </div>
);

const ServiceForm: React.FC<{ service: Service | null; categories: Category[]; onSave: (service: Service) => void; onCancel: () => void; }> = ({ service, categories, onSave, onCancel }) => {
    const [formData, setFormData] = useState<Partial<Service>>(service || { name: '', description: '', duration: 30, price: 50, categoryId: categories[0]?.id || '', availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name) newErrors.name = "Service name is required.";
        if (!formData.duration || formData.duration <= 0) newErrors.duration = "Duration must be a positive number.";
        if (!formData.price || formData.price < 0) newErrors.price = "Price cannot be negative.";
        if (!formData.categoryId) newErrors.categoryId = "Category is required.";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'duration' || name === 'price' ? parseInt(value) || 0 : value }));
    }

    const handleDayChange = (day: string) => {
        const currentDays = formData.availableDays || [];
        const newDays = currentDays.includes(day)
            ? currentDays.filter(d => d !== day)
            : [...currentDays, day];
        setFormData(prev => ({ ...prev, availableDays: newDays }));
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            onSave(formData as Service);
        }
    }
    
    return (
         <GlassCard>
             <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{service ? 'Edit Service' : 'Add New Service'}</h2>
             <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Service Name</label>
                    <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className="mt-1 block w-full bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">Available Days</label>
                    <div className="mt-2 grid grid-cols-4 sm:grid-cols-7 gap-2">
                        {daysOfWeek.map(day => (
                            <button type="button" key={day} onClick={() => handleDayChange(day)} className={`px-2 py-1 text-xs font-semibold rounded-full border transition-colors duration-200 ${
                                formData.availableDays?.includes(day) 
                                ? 'bg-blue-600 border-blue-600 text-white' 
                                : 'bg-transparent border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:border-blue-500 hover:text-blue-500'
                            }`}>
                                {day.substring(0,3)}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="duration" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Duration (min)</label>
                        <input type="number" name="duration" id="duration" value={formData.duration} onChange={handleChange} className="mt-1 block w-full bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        {errors.duration && <p className="text-red-500 text-xs mt-1">{errors.duration}</p>}
                    </div>
                    <div>
                        <label htmlFor="price" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Price ($)</label>
                        <input type="number" name="price" id="price" value={formData.price} onChange={handleChange} className="mt-1 block w-full bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
                    </div>
                </div>
                <div>
                    <label htmlFor="categoryId" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Category</label>
                    <select name="categoryId" id="categoryId" value={formData.categoryId} onChange={handleChange} className="mt-1 block w-full bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                        <option value="">Select a category</option>
                        {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                    </select>
                    {errors.categoryId && <p className="text-red-500 text-xs mt-1">{errors.categoryId}</p>}
                </div>
                 <div className="flex justify-end space-x-3 pt-2">
                     <button type="button" onClick={onCancel} className="bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-gray-900 dark:text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300">Cancel</button>
                     <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300">Save Service</button>
                 </div>
             </form>
         </GlassCard>
    )
}

const CategoryManager: React.FC<{categories: Category[], setCategories: React.Dispatch<React.SetStateAction<Category[]>>}> = ({ categories, setCategories }) => {
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [newCategoryName, setNewCategoryName] = useState("");
    const { addToast } = useToast();

    const handleSave = () => {
        if (editingCategory && newCategoryName) {
            setCategories(cats => cats.map(c => c.id === editingCategory.id ? { ...c, name: newCategoryName } : c));
            addToast("Category updated", "success");
        } else if (newCategoryName) {
            setCategories(cats => [...cats, { id: `cat_${new Date().getTime()}`, name: newCategoryName }]);
            addToast("Category added", "success");
        }
        setEditingCategory(null);
        setNewCategoryName("");
    }

    return (
        <GlassCard>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Manage Categories</h2>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {categories.map(cat => (
                    <div key={cat.id} className="flex justify-between items-center p-2 bg-black/5 dark:bg-white/5 rounded-lg">
                        {editingCategory?.id === cat.id ? (
                            <input type="text" value={newCategoryName} onChange={e => setNewCategoryName(e.target.value)} className="w-full bg-transparent focus:outline-none" autoFocus onBlur={handleSave} onKeyDown={e => e.key === 'Enter' && handleSave()} />
                        ) : (
                            <span className="font-semibold text-gray-800 dark:text-white">{cat.name}</span>
                        )}
                        <button onClick={() => { setEditingCategory(cat); setNewCategoryName(cat.name); }} className="text-gray-400 hover:text-blue-500 ml-2">
                            <EditIcon className="w-4 h-4" />
                        </button>
                    </div>
                ))}
            </div>
            <div className="mt-4 flex gap-2">
                <input type="text" placeholder="New category name" value={editingCategory ? "" : newCategoryName} onChange={e => setNewCategoryName(e.target.value)} onFocus={() => setEditingCategory(null)} className="flex-grow bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                <button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold p-2 rounded-lg transition-all duration-300">
                    {editingCategory ? <CheckIcon className="w-5 h-5"/> : <PlusIcon className="w-5 h-5"/>}
                </button>
            </div>
        </GlassCard>
    )
}

interface ServicesPageProps {
  services: Service[];
  setServices: React.Dispatch<React.SetStateAction<Service[]>>;
  categories: Category[];
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ services, setServices, categories, setCategories }) => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [serviceToDelete, setServiceToDelete] = useState<Service | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { addToast } = useToast();

  const handleSave = (service: Service) => {
    if (service.id && services.some(s => s.id === service.id)) {
        setServices(services.map(s => s.id === service.id ? service : s));
        addToast("Service updated successfully!", "success");
    } else {
        setServices([...services, { ...service, id: `service_${new Date().getTime()}` }]);
        addToast("Service created successfully!", "success");
    }
    setSelectedService(null);
    setIsCreating(false);
  }
  
  const handleSelect = (service: Service) => { setSelectedService(service); setIsCreating(false); }
  const handleAddNew = () => { setSelectedService(null); setIsCreating(true); }
  const handleCancel = () => { setSelectedService(null); setIsCreating(false); }
  const handleDeleteRequest = (service: Service) => { setServiceToDelete(service); }
  const confirmDelete = () => {
      if(serviceToDelete) {
          setServices(services.filter(s => s.id !== serviceToDelete.id));
          addToast(`Service "${serviceToDelete.name}" deleted.`, "info");
          setServiceToDelete(null);
          if (selectedService?.id === serviceToDelete.id) {
            setSelectedService(null);
          }
      }
  }

  const filteredServices = useMemo(() => {
    if (!searchTerm) return services;
    return services.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [services, searchTerm]);

  const servicesByCategory = useMemo(() => {
    return filteredServices.reduce((acc, service) => {
      const category = categories.find(c => c.id === service.categoryId)?.name || 'Uncategorized';
      if (!acc[category]) acc[category] = [];
      acc[category].push(service);
      return acc;
    }, {} as Record<string, Service[]>);
  }, [filteredServices, categories]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center gap-4 flex-wrap">
        <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Services</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your business's offerings.</p>
        </div>
        <div className="flex items-center gap-4">
             <input type="text" placeholder="Search services..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-64 bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
            <button onClick={handleAddNew} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-300">
                Add New
            </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-8">
            <GlassCard>
                <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2">
                    {Object.keys(servicesByCategory).length > 0 ? Object.keys(servicesByCategory).sort().map((category) => (
                        <div key={category}>
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 sticky top-0 bg-gray-100/80 dark:bg-gray-900/50 backdrop-blur-sm py-1 -ml-6 pl-6 -mr-2 pr-2">{category}</h2>
                            <div className="space-y-3">
                                {servicesByCategory[category].map(service => <ServiceItem key={service.id} service={service} onSelect={handleSelect} onDelete={handleDeleteRequest} />)}
                            </div>
                        </div>
                    )) : (
                        <div className="text-center py-10">
                            <p className="text-gray-500 dark:text-gray-400">No services found.</p>
                        </div>
                    )}
                </div>
            </GlassCard>
            <CategoryManager categories={categories} setCategories={setCategories} />
        </div>
        
        <div className="lg:col-span-2">
            {(selectedService || isCreating) ? (
                <ServiceForm service={selectedService} categories={categories} onSave={handleSave} onCancel={handleCancel} />
            ) : (
                <GlassCard className="flex flex-col items-center justify-center h-full min-h-[300px] text-center">
                    <ServicesIcon className="w-16 h-16 text-gray-400 dark:text-gray-500 mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Manage Your Services</h3>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">Select a service on the left to edit its details, or click "Add New" to create one.</p>
                </GlassCard>
            )}
        </div>
      </div>
      <Modal 
        isOpen={!!serviceToDelete} 
        onClose={() => setServiceToDelete(null)}
        title="Delete Service"
      >
        <p className="text-gray-600 dark:text-gray-300">Are you sure you want to delete "{serviceToDelete?.name}"? This action cannot be undone.</p>
        <div className="flex justify-end space-x-3 mt-6">
            <button type="button" onClick={() => setServiceToDelete(null)} className="bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-gray-900 dark:text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300">Cancel</button>
            <button type="button" onClick={confirmDelete} className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300">Delete</button>
        </div>
      </Modal>
    </div>
  );
};

export default ServicesPage;
