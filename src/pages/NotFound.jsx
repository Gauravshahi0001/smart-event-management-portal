import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 text-center bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-md space-y-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-9xl font-black bg-gradient-to-r from-primary-600 via-secondary-500 to-accent-500 bg-clip-text text-transparent"
        >
          404
        </motion.div>
        
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Lost in Space?
        </h2>
        
        <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto font-medium">
          The page you are looking for doesn't exist or has been shifted to a new location.
        </p>

        <div className="pt-4">
          <Link to="/">
            <Button variant="primary" className="px-8">
              Back to Safety
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
