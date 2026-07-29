import React from 'react';

const Input = ({
  label,
  error,
  type = 'text',
  icon: Icon,
  className = '',
  id,
  ...props
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative rounded-xl shadow-sm">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Icon size={18} />
          </div>
        )}
        <input
          type={type}
          id={id}
          className={`block w-full rounded-xl transition-all duration-200 bg-white dark:bg-slate-900 border 
            ${Icon ? 'pl-10' : 'pl-4'} pr-4 py-2.5 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500
            ${error 
              ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
              : 'border-slate-200 dark:border-slate-800 focus:border-primary-500 focus:ring-primary-500'
            } focus:ring-2 focus:ring-opacity-20 outline-none`}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1.5 text-sm text-red-500 font-medium">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
