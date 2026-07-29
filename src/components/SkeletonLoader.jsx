import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-2xl overflow-hidden shadow-sm animate-pulse flex flex-col h-full">
      <div className="aspect-video w-full bg-slate-200 dark:bg-slate-800" />
      <div className="p-5 flex flex-col flex-1 space-y-4">
        <div className="flex justify-between items-center">
          <div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded-md" />
          <div className="h-4 w-20 bg-slate-200 dark:bg-slate-800 rounded-md" />
        </div>
        <div className="h-6 w-3/4 bg-slate-200 dark:bg-slate-800 rounded-md" />
        <div className="space-y-2 flex-1">
          <div className="h-3.5 w-full bg-slate-200 dark:bg-slate-800 rounded-md" />
          <div className="h-3.5 w-2/3 bg-slate-200 dark:bg-slate-800 rounded-md" />
        </div>
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <div className="h-3 w-1/2 bg-slate-200 dark:bg-slate-800 rounded-md" />
          <div className="h-3 w-1/3 bg-slate-200 dark:bg-slate-800 rounded-md" />
        </div>
        <div className="grid grid-cols-2 gap-2 pt-2">
          <div className="h-9 bg-slate-200 dark:bg-slate-800 rounded-xl" />
          <div className="h-9 bg-slate-200 dark:bg-slate-800 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

const SkeletonLoader = ({ count = 6, layout = 'grid' }) => {
  return (
    <div className={layout === 'grid' 
      ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      : "space-y-6"
    }>
      {Array.from({ length: count }).map((_, idx) => (
        <SkeletonCard key={idx} />
      ))}
    </div>
  );
};

export default SkeletonLoader;
