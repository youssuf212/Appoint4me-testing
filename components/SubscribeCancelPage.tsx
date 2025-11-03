import React from 'react';
import GlassCard from './common/GlassCard';
import { Logo } from '../constants';

const SubscribeCancelPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex flex-col items-center justify-center p-4">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,_rgba(239,68,68,0.1)_0%,_transparent_30%)]"></div>
      
      <div className="relative z-10 text-center">
        <Logo className="h-12 w-auto mx-auto mb-8" />
        <GlassCard className="max-w-md w-full">
          <div className="p-6">
            <div className="w-16 h-16 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h1 className="text-3xl font-extrabold text-white mb-2">Subscription Canceled</h1>
            <p className="text-gray-300 mb-8">
              It looks like you've canceled the subscription process. Your card has not been charged.
            </p>
            <a
              href="/"
              className="w-full block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transform hover:scale-105 transition-all duration-300"
            >
              Return to Pricing
            </a>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default SubscribeCancelPage;
