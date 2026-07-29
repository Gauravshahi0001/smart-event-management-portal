import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { HiOutlineArrowLeft } from 'react-icons/hi';
import EventForm from '../components/EventForm';

const EditEvent = () => {
  const { id } = useParams();
  const { events, updateEvent, currentUser } = useApp();
  const navigate = useNavigate();

  // Authentication check
  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/login');
    }
  }, [currentUser, navigate]);

  if (!currentUser || currentUser.role !== 'admin') return null;

  // Fetch target event data
  const event = events.find(e => e.id === parseInt(id) || e.id === id);

  const handleSubmit = (formData) => {
    updateEvent(id, formData);
    navigate('/admin');
  };

  if (!event) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">Event Not Found</h2>
        <p className="text-slate-500 mb-6">The event you want to edit does not exist or has been deleted.</p>
        <Link to="/admin">
          <button className="px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl shadow-md">
            Return to Console
          </button>
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors duration-300"
    >
      
      {/* Header Back Button */}
      <div className="mb-6 flex items-center space-x-2">
        <Link to="/admin" className="inline-flex items-center text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors text-sm font-semibold">
          <HiOutlineArrowLeft className="mr-1.5" />
          <span>Back to Console</span>
        </Link>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Edit Event Listing
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
          Modify details for "{event.title}".
        </p>
      </div>

      <EventForm
        initialData={event}
        onSubmit={handleSubmit}
        submitLabel="Update Event"
        showResetButton={true}
      />
    </motion.div>
  );
};

export default EditEvent;
