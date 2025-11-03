import React, { useState } from 'react';
import GlassCard from './common/GlassCard';
import { MOCK_STAFF, MOCK_SERVICES } from '../constants';
import type { WorkingHours } from '../App';
import type { BusinessProfile } from '../types';
import { useToast } from '../contexts/ToastContext';


const BookingPagePreview: React.FC<{ businessName: string }> = ({ businessName }) => (
    <div className="w-full max-w-sm mx-auto bg-gray-200 dark:bg-gray-800 rounded-2xl p-2 shadow-lg">
        <div className="aspect-[9/16] w-full bg-white dark:bg-gray-900 rounded-xl overflow-hidden">
            <div className="bg-gray-100 dark:bg-gray-800 p-4 text-center">
                <h3 className="font-bold text-gray-900 dark:text-white">{businessName}</h3>
                <p className="text-xs text-gray-500">Select a service to book</p>
            </div>
            <div className="p-2 space-y-2">
                {MOCK_SERVICES.slice(0, 3).map(service => (
                    <div key={service.id} className="p-2 bg-gray-100 dark:bg-gray-800 rounded-md flex justify-between items-center">
                        <div>
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">{service.name}</p>
                            <p className="text-xs text-gray-500">{service.duration} min</p>
                        </div>
                        <p className="text-sm font-bold text-blue-500">${service.price}</p>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

interface SettingsPageProps {
    workingHours: WorkingHours;
    setWorkingHours: React.Dispatch<React.SetStateAction<WorkingHours>>;
    businessProfile: BusinessProfile;
    setBusinessProfile: React.Dispatch<React.SetStateAction<BusinessProfile>>;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ workingHours, setWorkingHours, businessProfile, setBusinessProfile }) => {
    const [profileData, setProfileData] = useState(businessProfile);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const { addToast } = useToast();
    
    const bookingLink = `${window.location.origin}/${profileData.slug}`;

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!profileData.name) newErrors.businessName = "Business name is required.";
        if (!profileData.phone) newErrors.phone = "Phone number is required.";
        if (!profileData.slug) newErrors.slug = "Business URL slug is required.";
        if (/\s/.test(profileData.slug)) newErrors.slug = "Slug cannot contain spaces.";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(validate()) {
            setBusinessProfile(profileData);
            addToast("Settings saved successfully!", "success");
        }
    }

    const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (name === 'slug') {
            setProfileData({ ...profileData, [name]: value.toLowerCase().replace(/\s/g, '-') });
        } else {
            setProfileData({ ...profileData, [name]: value });
        }
    }

    const handleWorkingHoursChange = (day: string, field: 'open' | 'close' | 'enabled', value: string | boolean) => {
        setWorkingHours(currentHours => {
            const daySchedule = currentHours[day];
            if (!daySchedule) return currentHours;

            const newHours = { ...currentHours };
            const updatedDaySchedule = { ...daySchedule };

            if (field === 'enabled' && typeof value === 'boolean') {
                updatedDaySchedule.enabled = value;
            } else if (field === 'open' && typeof value === 'string') {
                updatedDaySchedule.open = value;
            } else if (field === 'close' && typeof value === 'string') {
                updatedDaySchedule.close = value;
            } else {
                return currentHours;
            }

            newHours[day] = updatedDaySchedule;
            return newHours;
        });
    };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your profile and booking preferences.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
            <GlassCard>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Business Profile</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Business Name</label>
                        <input type="text" name="name" id="name" value={profileData.name} onChange={handleProfileChange} className="mt-1 block w-full bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        {errors.businessName && <p className="text-red-500 text-xs mt-1">{errors.businessName}</p>}
                    </div>
                     <div>
                        <label htmlFor="slug" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Business URL Slug</label>
                        <div className="mt-1 flex rounded-md shadow-sm">
                            <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-gray-500 sm:text-sm">{window.location.origin}/</span>
                            <input type="text" name="slug" id="slug" value={profileData.slug} onChange={handleProfileChange} className="flex-1 block w-full min-w-0 rounded-none rounded-r-md bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        </div>
                        {errors.slug && <p className="text-red-500 text-xs mt-1">{errors.slug}</p>}
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Phone Number</label>
                        <input type="text" name="phone" id="phone" value={profileData.phone} onChange={handleProfileChange} className="mt-1 block w-full bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                        <label htmlFor="address" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Address</label>
                        <input type="text" name="address" id="address" value={profileData.address} onChange={handleProfileChange} className="mt-1 block w-full bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    </div>
                    <div className="flex justify-end pt-2">
                        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300">Save Changes</button>
                    </div>
                </form>
            </GlassCard>
            <GlassCard>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Working Hours</h2>
                <div className="space-y-3">
                    {Object.entries(workingHours).map(([day, hours]) => (
                        <div key={day} className="grid grid-cols-4 items-center gap-4">
                            <div className="col-span-1 flex items-center">
                                <input type="checkbox" checked={hours.enabled} onChange={e => handleWorkingHoursChange(day, 'enabled', e.target.checked)} className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 mr-3" />
                                <span className="font-semibold text-gray-800 dark:text-white">{day}</span>
                            </div>
                            <div className="col-span-3 flex items-center gap-2">
                                <input type="time" value={hours.open} onChange={e => handleWorkingHoursChange(day, 'open', e.target.value)} disabled={!hours.enabled} className="block w-full bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-1 px-2 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 sm:text-sm disabled:opacity-50" />
                                <span>-</span>
                                <input type="time" value={hours.close} onChange={e => handleWorkingHoursChange(day, 'close', e.target.value)} disabled={!hours.enabled} className="block w-full bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md shadow-sm py-1 px-2 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 sm:text-sm disabled:opacity-50" />
                            </div>
                        </div>
                    ))}
                </div>
            </GlassCard>
            <GlassCard>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Staff Management</h2>
                <div className="space-y-3">
                    {MOCK_STAFF.map(staff => (
                        <div key={staff.id} className="flex justify-between items-center p-3 bg-black/5 dark:bg-white/5 rounded-lg">
                            <p className="font-semibold text-gray-800 dark:text-white">{staff.name}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 bg-blue-500/10 px-2 py-1 rounded-full">{staff.role}</p>
                        </div>
                    ))}
                </div>
            </GlassCard>
        </div>
        
        <div className="space-y-8 lg:col-span-1">
            <GlassCard>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Booking Page Preview</h2>
                <BookingPagePreview businessName={profileData.name} />
            </GlassCard>
            <GlassCard className="flex flex-col items-center justify-center">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Your Booking Page QR Code</h2>
                <div className="p-4 bg-white rounded-lg">
                    <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(bookingLink)}`}
                        alt="Booking Page QR Code"
                        width={200}
                        height={200}
                    />
                </div>
                <input 
                    type="text" 
                    readOnly 
                    value={bookingLink}
                    onClick={(e) => (e.target as HTMLInputElement).select()}
                    className="mt-4 w-full text-center bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20 rounded-md py-2 px-3 text-gray-600 dark:text-gray-300 text-sm"
                />
            </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;