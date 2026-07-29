import React from 'react';
import { HiOutlineCalendarDays } from 'react-icons/hi2';
import Button from './Button';

const EmptyState = ({
  title = "No Events Found",
  description = "Try adjusting your filters or search keywords to find what you're looking for.",
  actionLabel,
  onAction,
  icon: Icon = HiOutlineCalendarDays
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-12 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm max-w-lg mx-auto my-8">
      <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-full text-slate-400 dark:text-slate-500 mb-5">
        <Icon size={48} />
      </div>
      <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-sm">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="outline" size="sm">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
