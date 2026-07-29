import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineCalendarDays, HiOutlineMapPin, HiOutlineTicket, HiOutlineArrowDownTray, HiMagnifyingGlass } from 'react-icons/hi2';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';

const BookingHistory = () => {
  const { bookings, currentUser, cancelBooking, showToast } = useApp();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Route protection
  React.useEffect(() => {
    if (!currentUser) {
      navigate('/login');
    }
  }, [currentUser, navigate]);

  if (!currentUser) return null;

  const handleCancel = (bookingId) => {
    if (window.confirm(`Are you sure you want to cancel booking ${bookingId}?`)) {
      cancelBooking(bookingId);
    }
  };

  const handleDownload = (bookingId) => {
    showToast(`Downloading Ticket PDF for ${bookingId}...`, 'info');
  };

  // Filter bookings
  const filteredBookings = bookings.filter(b => {
    const matchesTab = activeTab === 'All' || b.status === activeTab;
    const matchesSearch = b.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.eventTitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  // Sort bookings
  const sortedBookings = [...filteredBookings].sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.bookingDate) - new Date(a.bookingDate);
    if (sortBy === 'oldest') return new Date(a.bookingDate) - new Date(b.bookingDate);
    if (sortBy === 'price-desc') return b.totalPrice - a.totalPrice;
    if (sortBy === 'price-asc') return a.totalPrice - b.totalPrice;
    return 0;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Upcoming':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-400 border border-blue-200 dark:border-blue-800';
      case 'Completed':
        return 'bg-green-100 text-green-800 dark:bg-green-950/60 dark:text-green-400 border border-green-200 dark:border-green-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-400 border border-red-200 dark:border-red-800';
      default:
        return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors duration-300"
    >
      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          My Bookings
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
          View your registered passes, ticket IDs, receipts, and event schedules.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-4 sm:p-6 mb-8 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Tabs */}
          <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 dark:bg-slate-950 rounded-xl">
            {['All', 'Upcoming', 'Completed', 'Cancelled'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  activeTab === tab
                    ? 'bg-white dark:bg-slate-800 text-primary-600 dark:text-primary-400 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <div className="relative w-full sm:w-64">
              <HiMagnifyingGlass className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                placeholder="Search booking ID or title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-primary-500 text-slate-900 dark:text-slate-100"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-auto px-3 py-2 text-xs font-medium bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-primary-500 text-slate-900 dark:text-slate-100"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="price-asc">Price: Low to High</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bookings List */}
      {sortedBookings.length > 0 ? (
        <div className="space-y-6">
          <AnimatePresence>
            {sortedBookings.map((booking) => {
              const formattedEventDate = new Date(booking.eventDate).toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              });

              return (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row"
                >
                  {/* Event Cover Image */}
                  <div className="md:w-56 aspect-video md:aspect-auto overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                    <img
                      src={booking.eventImage}
                      alt={booking.eventTitle}
                      className="object-cover w-full h-full"
                    />
                  </div>

                  {/* Booking Details */}
                  <div className="flex-1 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2.5">
                      <div className="flex items-center space-x-3">
                        <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 uppercase">
                          Booking ID: {booking.id}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${getStatusBadge(booking.status)}`}>
                          {booking.status}
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white hover:text-primary-600 transition-colors">
                        <Link to={`/events/${booking.eventId}`}>{booking.eventTitle}</Link>
                      </h3>

                      {/* Meta info */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                        <div className="flex items-center space-x-1">
                          <HiOutlineCalendarDays size={15} className="text-primary-500" />
                          <span>{formattedEventDate} ({booking.eventTime || '09:00 AM'})</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <HiOutlineMapPin size={15} className="text-secondary-500" />
                          <span>{(booking.eventVenue || booking.eventLocation).split(',')[0]}</span>
                        </div>
                      </div>
                    </div>

                    {/* Breakdown & Action buttons */}
                    <div className="flex items-center justify-between md:flex-col md:items-end gap-3 border-t md:border-t-0 border-slate-100 dark:border-slate-800 pt-4 md:pt-0 shrink-0">
                      <div className="text-left md:text-right">
                        <div className="text-xs text-slate-400 font-semibold uppercase">{booking.ticketQuantity} Ticket(s)</div>
                        <div className="text-lg font-extrabold text-primary-600 dark:text-primary-400">
                          ${booking.totalPrice.toFixed(2)}
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Button
                          onClick={() => handleDownload(booking.id)}
                          variant="outline"
                          size="sm"
                          className="flex items-center space-x-1"
                        >
                          <HiOutlineArrowDownTray size={14} />
                          <span>Ticket</span>
                        </Button>

                        {booking.status === 'Upcoming' && (
                          <Button
                            onClick={() => handleCancel(booking.id)}
                            variant="outline"
                            size="sm"
                            className="text-red-500 border-red-200 hover:bg-red-50 dark:hover:bg-red-950/20 dark:border-red-900/30"
                          >
                            Cancel
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <EmptyState
          title="No Bookings Found"
          description="We couldn't find any ticket reservations matching your selected filter or search keyword."
          actionLabel="Explore Events"
          onAction={() => navigate('/events')}
          icon={HiOutlineTicket}
        />
      )}
    </motion.div>
  );
};

export default BookingHistory;
