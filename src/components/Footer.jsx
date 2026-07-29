import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi2';
import Button from './Button';
import Input from './Input';
import Modal from './Modal';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 dark:bg-slate-950 transition-colors duration-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4 col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 text-primary-400">
              <HiSparkles size={24} className="animate-pulse" />
              <span className="font-extrabold text-xl tracking-tight text-white">
                SmartEvent
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Elevate your event experience. Discover conferences, concerts, workshops, and gatherings tailored for innovators and enthusiasts.
            </p>
            <div className="flex space-x-3.5 pt-2">
              <a href="#" className="p-2 bg-slate-800 hover:bg-primary-600 text-slate-300 hover:text-white rounded-lg transition-colors duration-200">
                <FaFacebookF size={16} />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-primary-400 text-slate-300 hover:text-white rounded-lg transition-colors duration-200">
                <FaTwitter size={16} />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-pink-600 text-slate-300 hover:text-white rounded-lg transition-colors duration-200">
                <FaInstagram size={16} />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-primary-700 text-slate-300 hover:text-white rounded-lg transition-colors duration-200">
                <FaLinkedinIn size={16} />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition-colors duration-200">
                <FaGithub size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-primary-400 transition-colors">Home</Link></li>
              <li><Link to="/events" className="hover:text-primary-400 transition-colors">Browse Events</Link></li>
              <li><Link to="/history" className="hover:text-primary-400 transition-colors">My Bookings</Link></li>
              <li><Link to="/admin" className="hover:text-primary-400 transition-colors">Admin Area</Link></li>
            </ul>
          </div>

          {/* Business Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Legal & Support</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Contact Support</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Stay Connected</h4>
            <p className="text-sm text-slate-400 mb-4">
              Subscribe to get notified about upcoming popular events and early bird prices.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-primary-500"
              />
              <Button type="submit" variant="primary" size="sm" className="w-full">
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 text-center text-xs text-slate-500 space-y-2">
          <p>© {new Date().getFullYear()} SmartEvent Portal. Built with React, Tailwind CSS and Framer Motion.</p>
          <p>
            Developed with ❤️ by{' '}
            <button
              onClick={() => setAboutModalOpen(true)}
              className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent font-bold hover:brightness-125 hover:underline transition-all cursor-pointer"
            >
              Gaurav Kumar
            </button>
          </p>
        </div>
      </div>

      {/* About Developer Modal */}
      <Modal
        isOpen={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
        title="About Developer"
        size="sm"
      >
        <div className="space-y-4 py-1 text-slate-700 dark:text-slate-200">
          <div className="flex items-center space-x-3.5 p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800">
            <div className="p-2.5 bg-primary-100 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400 rounded-lg shrink-0">
              <HiSparkles size={22} />
            </div>
            <div>
              <div className="text-[11px] text-slate-400 uppercase font-semibold tracking-wider">Developer</div>
              <div className="font-extrabold text-slate-900 dark:text-white text-base">Gaurav Kumar</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800">
              <div className="text-slate-400 font-semibold mb-0.5">Role</div>
              <div className="font-bold text-slate-800 dark:text-slate-100">Frontend Developer</div>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800">
              <div className="text-slate-400 font-semibold mb-0.5">Project</div>
              <div className="font-bold text-slate-800 dark:text-slate-100">Smart Event Portal</div>
            </div>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 text-xs space-y-1.5">
            <div className="text-slate-400 font-semibold">Built Using</div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['React', 'Tailwind CSS', 'Framer Motion', 'React Router'].map((tech) => (
                <span key={tech} className="px-2 py-0.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md font-semibold text-primary-600 dark:text-primary-400">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <Button onClick={() => setAboutModalOpen(false)} variant="outline" className="w-full">
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </footer>
  );
};

export default Footer;

