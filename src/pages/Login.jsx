import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { HiOutlineMail, HiOutlineLockClosed, HiEye, HiEyeOff } from 'react-icons/hi';
import { FaGoogle, FaGithub, FaApple } from 'react-icons/fa';
import Input from '../components/Input';
import Button from '../components/Button';

const Login = () => {
  const { login, showToast } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectPath = searchParams.get('redirect') || '/';

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const result = login(formData.email, formData.password);
      setLoading(false);
      if (result.success) {
        navigate(redirectPath);
      } else {
        setError(result.message);
      }
    }, 600);
  };

  const fillCredentials = (email, pwd) => {
    setFormData(prev => ({ ...prev, email, password: pwd }));
    setError('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-[80vh] flex items-center justify-center px-4 py-12 relative overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-300"
    >
      {/* Decorative blurs */}
      <div className="absolute top-10 left-10 w-48 h-48 bg-primary-400/10 dark:bg-primary-600/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-secondary-400/10 dark:bg-secondary-600/5 rounded-full blur-2xl pointer-events-none" />

      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-3xl p-8 shadow-xl relative z-10 transition-colors">
        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Welcome Back
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
            Enter details to access your dashboard & tickets.
          </p>
        </div>

        {/* Demo Credentials Alert */}
        <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-2xl text-xs space-y-2">
          <div className="font-bold text-slate-700 dark:text-slate-300">Demo Accounts:</div>
          <div className="flex justify-between items-center text-slate-500 dark:text-slate-400">
            <span>User: alex@example.com (password123)</span>
            <button
              onClick={() => fillCredentials('alex@example.com', 'password123')}
              className="text-primary-600 dark:text-primary-400 font-semibold hover:underline"
            >
              Autofill
            </button>
          </div>
          <div className="flex justify-between items-center text-slate-500 dark:text-slate-400">
            <span>Admin: admin@example.com (adminpassword)</span>
            <button
              onClick={() => fillCredentials('admin@example.com', 'adminpassword')}
              className="text-secondary-600 dark:text-secondary-400 font-semibold hover:underline"
            >
              Autofill
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3.5 bg-red-50 dark:bg-red-950/30 text-red-500 dark:text-red-400 rounded-xl text-sm font-semibold border border-red-100 dark:border-red-900/30">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email Address"
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            icon={HiOutlineMail}
            placeholder="name@company.com"
            required
          />

          {/* Password Input with Visibility Toggle */}
          <div className="w-full relative">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Password
            </label>
            <div className="relative rounded-xl shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <HiOutlineLockClosed size={18} />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="block w-full rounded-xl transition-all duration-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 pl-10 pr-10 py-2.5 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                {showPassword ? <HiEyeOff size={18} /> : <HiEye size={18} />}
              </button>
            </div>
          </div>

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between text-sm font-medium pt-1">
            <label className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="rounded border-slate-300 dark:border-slate-700 text-primary-600 focus:ring-primary-500 cursor-pointer"
              />
              <span>Remember me</span>
            </label>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Password reset instructions sent!", "info"); }} className="text-primary-600 dark:text-primary-400 hover:underline">
              Forgot Password?
            </a>
          </div>

          <Button type="submit" variant="primary" className="w-full py-3" loading={loading}>
            Sign In
          </Button>
        </form>

        {/* Divider */}
        <div className="relative flex items-center justify-center my-6">
          <div className="absolute inset-x-0 border-t border-slate-200 dark:border-slate-800" />
          <span className="relative px-3 text-xs bg-white dark:bg-slate-900 text-slate-400 font-bold uppercase">
            Or Sign In With
          </span>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-3 gap-2.5">
          <button onClick={() => showToast("Google Sign-In simulation success", "success")} className="flex justify-center items-center py-2 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300">
            <FaGoogle size={18} />
          </button>
          <button onClick={() => showToast("Github Sign-In simulation success", "success")} className="flex justify-center items-center py-2 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300">
            <FaGithub size={18} />
          </button>
          <button onClick={() => showToast("Apple Sign-In simulation success", "success")} className="flex justify-center items-center py-2 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300">
            <FaApple size={18} />
          </button>
        </div>

        {/* Sign Up Link */}
        <p className="text-center text-sm font-medium text-slate-500 dark:text-slate-400 mt-8">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary-600 dark:text-primary-400 hover:underline font-bold">
            Sign Up
          </Link>
        </p>
      </div>
    </motion.div>
  );
};

export default Login;
