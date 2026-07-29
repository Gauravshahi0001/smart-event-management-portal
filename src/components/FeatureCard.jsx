import React from 'react';
import { motion } from 'framer-motion';

const FeatureCard = ({ title, description, icon: Icon, color = 'primary' }) => {
  const colorSchemes = {
    primary: 'bg-primary-50 text-primary-600 dark:bg-primary-950/40 dark:text-primary-400',
    secondary: 'bg-secondary-50 text-secondary-600 dark:bg-secondary-950/40 dark:text-secondary-400',
    accent: 'bg-accent-50 text-accent-600 dark:bg-accent-950/40 dark:text-accent-400'
  };

  const selectedColor = colorSchemes[color] || colorSchemes.primary;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="p-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-2xl shadow-sm transition-all duration-300 flex flex-col items-start"
    >
      <div className={`p-4 rounded-xl ${selectedColor} mb-5`}>
        <Icon size={24} />
      </div>
      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export default FeatureCard;
