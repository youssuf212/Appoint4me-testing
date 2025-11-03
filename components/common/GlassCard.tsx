import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`bg-gray-500/5 dark:bg-white/5 backdrop-blur-lg border border-gray-500/10 dark:border-white/10 rounded-2xl p-6 shadow-2xl transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );
};

export default GlassCard;