import React from 'react';
import GlassCard from './common/GlassCard';
import { CheckIcon, Logo } from '../constants';

interface SubscribeSuccessPageProps {
  onGoToDashboard: () => void;
}

const SubscribeSuccessPage: React.FC<SubscribeSuccessPageProps> = ({ onGoToDashboard }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex flex-col items-center justify-center p-4">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.15)_0%,_transparent_30%)]"></div>
      
      <div className="relative z-10 text-center">
        <Logo className="h-12 w-auto mx-auto mb-8" />
        <GlassCard className="max-w-md w-full">
          <div className="p-6">
            <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckIcon className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-extrabold text-white mb-2">Subscription Successful!</h1>
            <p className="text-gray-300 mb-8">
              Welcome to Appoint4Me! Your account is ready. Let's get your business growing.
            </p>
            <button
              onClick={onGoToDashboard}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transform hover:scale-105 transition-all duration-300"
            >
              Go to Dashboard
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default SubscribeSuccessPage;
