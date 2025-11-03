import React, { useState, useCallback } from 'react';
import GlassCard from './common/GlassCard';
import { SparklesIcon } from '../constants';
import { generateBusinessInsights } from '../services/geminiService';
import type { Insight, Appointment, Service } from '../types';

const SkeletonLoader: React.FC = () => (
    <div className="space-y-4 animate-pulse">
        {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-black/10 dark:bg-white/10 p-3 rounded-lg">
                <div className="h-4 bg-black/20 dark:bg-white/20 rounded w-1/3 mb-2"></div>
                <div className="h-3 bg-black/20 dark:bg-white/20 rounded w-full"></div>
            </div>
        ))}
    </div>
);

interface AiAssistantProps {
    appointments: Appointment[];
    services: Service[];
}

const AiAssistant: React.FC<AiAssistantProps> = ({ appointments, services }) => {
  const [insights, setInsights] = useState<Insight[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleGenerateInsights = useCallback(async () => {
    setIsLoading(true);
    setError('');
    setInsights([]);
    try {
      const result = await generateBusinessInsights(appointments, services);
      setInsights(result);
    } catch (err) {
      setError('Failed to generate insights. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [appointments, services]);

  return (
    <GlassCard className="flex flex-col">
      <div className="flex items-center mb-4">
        <SparklesIcon className="w-6 h-6 text-blue-400 mr-3" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">AI Assistant</h2>
      </div>
      <div className="flex-grow text-gray-600 dark:text-gray-300 space-y-3 min-h-[150px]">
        {isLoading && <SkeletonLoader />}
        {error && <p className="text-red-500 dark:text-red-400">{error}</p>}
        {insights.length > 0 ? (
          <div className="space-y-3">
            {insights.map((insight, index) => (
              <div key={index} className="bg-black/5 dark:bg-white/5 p-3 rounded-lg">
                <h3 className="font-semibold text-gray-800 dark:text-white">{insight.title}</h3>
                <p className="text-sm">{insight.description}</p>
              </div>
            ))}
          </div>
        ) : (
          !isLoading && !error && <p>Click the button below to generate personalized business insights using AI.</p>
        )}
      </div>
      <button
        onClick={handleGenerateInsights}
        disabled={isLoading}
        className="mt-6 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center"
      >
        <SparklesIcon className="w-5 h-5 mr-2" />
        {isLoading ? 'Generating...' : 'Generate Insights'}
      </button>
    </GlassCard>
  );
};

export default AiAssistant;
