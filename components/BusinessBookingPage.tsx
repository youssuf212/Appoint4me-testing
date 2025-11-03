import React, { useState, useMemo } from 'react';
import GlassCard from './common/GlassCard';
import { Logo, CheckIcon } from '../constants';
import type { Service, BusinessProfile } from '../types';
import type { WorkingHours } from '../App';

interface BusinessBookingPageProps {
  services: Service[];
  workingHours: WorkingHours;
  businessProfile: BusinessProfile;
}

const BusinessBookingPage: React.FC<BusinessBookingPageProps> = ({ services, workingHours, businessProfile }) => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const availableTimeSlots = useMemo(() => {
    if (!selectedService) return [];

    const dayOfWeek = selectedDate.toLocaleDateString('en-US', { weekday: 'long' });
    const serviceIsAvailableOnDay = selectedService.availableDays.includes(dayOfWeek);
    const businessIsOpenOnDay = workingHours[dayOfWeek]?.enabled;

    if (!serviceIsAvailableOnDay || !businessIsOpenOnDay) return [];

    const { open, close } = workingHours[dayOfWeek];
    const slots = [];
    const startTime = new Date(`${selectedDate.toDateString()} ${open}`);
    const endTime = new Date(`${selectedDate.toDateString()} ${close}`);
    
    let currentTime = startTime;
    while (currentTime < endTime) {
      slots.push(currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      currentTime.setMinutes(currentTime.getMinutes() + selectedService.duration);
    }
    return slots;
  }, [selectedService, selectedDate, workingHours]);

  const handleBooking = () => {
    // In a real app, this would make an API call to save the appointment.
    // For now, we'll just show a confirmation screen.
    if(selectedService && selectedDate && selectedTime){
        setBookingConfirmed(true);
    }
  }

  if (bookingConfirmed) {
      return (
          <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex flex-col items-center justify-center p-4">
               <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.15)_0%,_transparent_30%)]"></div>
              <GlassCard className="text-center p-8">
                   <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckIcon className="w-8 h-8" />
                    </div>
                  <h1 className="text-3xl font-bold text-white">Booking Confirmed!</h1>
                  <p className="text-gray-300 mt-2">Your appointment for <span className="font-semibold">{selectedService?.name}</span> on</p>
                  <p className="text-blue-400 font-bold text-lg">{selectedDate.toDateString()} at {selectedTime}</p>
                  <p className="text-gray-300 mt-2">with <span className="font-semibold">{businessProfile.name}</span> has been scheduled.</p>
                  <button onClick={() => { setBookingConfirmed(false); setSelectedService(null); setSelectedTime(null); }} className="mt-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-300">
                    Book Another
                </button>
              </GlassCard>
          </div>
      )
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gradient-to-br dark:from-gray-900 dark:via-black dark:to-gray-900 text-gray-800 dark:text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <Logo className="h-12 w-auto mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">{businessProfile.name}</h1>
          <p className="text-gray-500 dark:text-gray-400">{businessProfile.address}</p>
        </header>

        <main>
          {!selectedService ? (
            <GlassCard>
                <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-6">Select a Service</h2>
                <div className="space-y-3">
                    {services.map(service => (
                        <button key={service.id} onClick={() => setSelectedService(service)} className="w-full text-left p-4 bg-black/5 dark:bg-white/5 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 transition-all duration-200">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white">{service.name}</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{service.duration} min</p>
                                </div>
                                <p className="text-lg font-semibold text-blue-500 dark:text-blue-400">${service.price}</p>
                            </div>
                        </button>
                    ))}
                </div>
            </GlassCard>
          ) : (
             <GlassCard>
                 <div className="flex justify-between items-start mb-6">
                    <div>
                        <button onClick={() => {setSelectedService(null); setSelectedTime(null);}} className="text-sm text-blue-500 hover:underline mb-2">&larr; Back to services</button>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Schedule: {selectedService.name}</h2>
                    </div>
                    <div className="text-right">
                        <p className="text-lg font-semibold text-blue-500 dark:text-blue-400">${selectedService.price}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{selectedService.duration} min</p>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="font-bold mb-2">Select a Date</h3>
                        <input 
                            type="date" 
                            value={selectedDate.toISOString().split('T')[0]}
                            onChange={e => { setSelectedDate(new Date(e.target.value)); setSelectedTime(null); }}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full p-2 rounded-md bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20"
                        />
                    </div>
                    <div>
                        <h3 className="font-bold mb-2">Select a Time</h3>
                        <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                            {availableTimeSlots.length > 0 ? availableTimeSlots.map(time => (
                                <button 
                                    key={time} 
                                    onClick={() => setSelectedTime(time)}
                                    className={`p-2 rounded-md text-sm font-semibold transition-colors duration-200 ${selectedTime === time ? 'bg-blue-600 text-white' : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10'}`}
                                >
                                    {time}
                                </button>
                            )) : (
                                <p className="col-span-3 text-sm text-gray-500 dark:text-gray-400">No available slots on this day. Please select another date.</p>
                            )}
                        </div>
                    </div>
                 </div>

                 {selectedTime && (
                     <div className="mt-8 text-center border-t border-black/10 dark:border-white/10 pt-6">
                        <p className="text-lg">You selected:</p>
                        <p className="text-2xl font-bold text-blue-400">{selectedDate.toDateString()} at {selectedTime}</p>
                        <button onClick={handleBooking} className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transform hover:scale-105 transition-all duration-300">
                            Confirm Booking
                        </button>
                     </div>
                 )}
             </GlassCard>
          )}
        </main>
      </div>
    </div>
  );
};

export default BusinessBookingPage;
