import React from 'react';
import { motion } from 'framer-motion';
import { HiCpuChip, HiMusicalNote, HiBriefcase, HiSparkles } from 'react-icons/hi2';
import { BiCake } from 'react-icons/bi';
import { MdFitnessCenter } from 'react-icons/md';

const CategoryCard = ({ name, count, onClick, isActive }) => {
  // Map category name to icon
  const getIcon = (catName) => {
    switch (catName.toLowerCase()) {
      case 'technology':
        return <HiCpuChip size={26} className="text-blue-500" />;
      case 'music':
        return <HiMusicalNote size={26} className="text-violet-500" />;
      case 'business':
        return <HiBriefcase size={26} className="text-amber-500" />;
      case 'food & drinks':
        return <BiCake size={26} className="text-orange-500" />;
      case 'sports & wellness':
        return <MdFitnessCenter size={26} className="text-emerald-500" />;
      default:
        return <HiSparkles size={26} className="text-pink-500" />;
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`flex items-center space-x-4 p-5 rounded-2xl w-full text-left transition-all duration-300 border
        ${
          isActive
            ? 'bg-primary-50/80 dark:bg-primary-950/20 border-primary-500 shadow-md ring-2 ring-primary-500/10'
            : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm'
        }`}
    >
      <div className={`p-3.5 rounded-xl ${
        isActive 
          ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400' 
          : 'bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
      } transition-colors`}>
        {getIcon(name)}
      </div>
      <div>
        <h4 className="font-bold text-slate-800 dark:text-white transition-colors text-base">
          {name}
        </h4>
        <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider mt-0.5">
          {count} {count === 1 ? 'Event' : 'Events'}
        </p>
      </div>
    </motion.button>
  );
};

export default CategoryCard;
