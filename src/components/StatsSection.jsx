import React from 'react';
import { HiOutlineUserGroup, HiOutlineCalendar, HiOutlineCheckBadge, HiOutlineSparkles } from 'react-icons/hi2';

const StatsSection = () => {
  const stats = [
    { label: 'Active Eventgoers', value: '45,000+', icon: HiOutlineUserGroup, color: 'text-blue-600' },
    { label: 'Successful Events Hosted', value: '1,200+', icon: HiOutlineCalendar, color: 'text-violet-600' },
    { label: 'Certified Organizers', value: '350+', icon: HiOutlineCheckBadge, color: 'text-amber-500' },
    { label: 'Satisfaction Rating', value: '99.9%', icon: HiOutlineSparkles, color: 'text-emerald-500' }
  ];

  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 p-6 rounded-2xl shadow-sm text-center flex flex-col items-center justify-center transition-colors"
              >
                <div className={`p-3 bg-slate-50 dark:bg-slate-800 rounded-xl mb-4 ${stat.color}`}>
                  <Icon size={26} />
                </div>
                <div className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
