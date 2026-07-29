import React from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineRocketLaunch } from 'react-icons/hi2';
import Button from './Button';

const CTASection = () => {
  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-750 dark:to-secondary-750 py-12 px-6 sm:px-12 lg:py-16 lg:px-20 text-center shadow-xl shadow-primary-600/10">
          {/* Background circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-xl pointer-events-none translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="inline-flex p-3 bg-white/10 rounded-2xl text-white mb-6">
              <HiOutlineRocketLaunch size={32} className="animate-bounce" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Ready to Host Your Own Event?
            </h2>
            <p className="text-primary-100 text-base sm:text-lg mb-8 leading-relaxed">
              Create an account today to publish events, track ticket registrations, analyze sales, and engage with a global audience.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
              <Link to="/register" className="w-full sm:w-auto">
                <Button variant="accent" className="w-full sm:w-auto px-8 py-3.5">
                  Sign Up Free
                </Button>
              </Link>
              <Link to="/events" className="w-full sm:w-auto">
                <Button variant="ghost" className="w-full sm:w-auto text-white hover:bg-white/10 border border-white/20">
                  Browse Events
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
