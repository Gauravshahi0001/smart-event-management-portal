import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiCheckCircle, HiExclamationCircle, HiInformationCircle, HiX } from 'react-icons/hi';
import { useApp } from '../context/AppContext';

const Toast = () => {
  const { toast } = useApp();

  if (!toast) return null;

  const icons = {
    success: <HiCheckCircle size={22} className="text-green-500 shrink-0" />,
    error: <HiExclamationCircle size={22} className="text-red-500 shrink-0" />,
    info: <HiInformationCircle size={22} className="text-blue-500 shrink-0" />
  };

  const borders = {
    success: 'border-green-500/30 bg-green-50/90 dark:bg-slate-900/95 dark:border-green-500/40 text-slate-800 dark:text-slate-100',
    error: 'border-red-500/30 bg-red-50/90 dark:bg-slate-900/95 dark:border-red-500/40 text-slate-800 dark:text-slate-100',
    info: 'border-blue-500/30 bg-blue-50/90 dark:bg-slate-900/95 dark:border-blue-500/40 text-slate-800 dark:text-slate-100'
  };

  return (
    <AnimatePresence>
      <motion.div
        key={toast.id}
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.9 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        className={`fixed bottom-6 right-6 z-50 flex items-center space-x-3 px-4 py-3 rounded-2xl border shadow-xl backdrop-blur-md max-w-md ${borders[toast.type] || borders.info}`}
      >
        {icons[toast.type] || icons.info}
        <span className="text-sm font-semibold pr-2">{toast.message}</span>
      </motion.div>
    </AnimatePresence>
  );
};

export default Toast;
