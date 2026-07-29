import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { 
  HiOutlineBriefcase, 
  HiOutlineUserGroup, 
  HiOutlineCurrencyDollar, 
  HiOutlinePlus, 
  HiOutlinePencilSquare, 
  HiOutlineTrash,
  HiMagnifyingGlass,
  HiOutlineTicket,
  HiOutlineChartBar
} from 'react-icons/hi2';
import Button from '../components/Button';

const AdminDashboard = () => {
  const { events, bookings, currentUser, deleteEvent } = useApp();
  const navigate = useNavigate();

  const [tableSearch, setTableSearch] = useState('');

  // Authentication: Only allow admin users
  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/login');
    }
  }, [currentUser, navigate]);

  if (!currentUser || currentUser.role !== 'admin') return null;

  // Calculators
  const totalEvents = events.length;
  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce((sum, b) => b.status !== 'Cancelled' ? sum + b.totalPrice : sum, 0);
  const totalUsersCount = 1450;

  // Search filtered events for admin table
  const filteredEvents = events.filter(e =>
    e.title.toLowerCase().includes(tableSearch.toLowerCase()) ||
    e.category.toLowerCase().includes(tableSearch.toLowerCase()) ||
    e.organizer.toLowerCase().includes(tableSearch.toLowerCase())
  );

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this event? This action cannot be undone.")) {
      deleteEvent(id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors duration-300"
    >
      
      {/* Top Banner Dashboard */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Admin Management Console
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
            Manage your event catalog, review stats, and track booking conversions.
          </p>
        </div>
        <Link to="/admin/add-event">
          <Button variant="primary" className="flex items-center space-x-2">
            <HiOutlinePlus size={18} />
            <span>Add Event</span>
          </Button>
        </Link>
      </div>

      {/* Stats Cards Widget */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: "Total Events", value: totalEvents, icon: HiOutlineBriefcase, color: "text-blue-500 bg-blue-50 dark:bg-blue-950/40" },
          { label: "Total Bookings", value: totalBookings, icon: HiOutlineTicket, color: "text-violet-500 bg-violet-50 dark:bg-violet-950/40" },
          { label: "Gross Revenue", value: `$${totalRevenue.toFixed(2)}`, icon: HiOutlineCurrencyDollar, color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40" },
          { label: "Registered Users", value: totalUsersCount, icon: HiOutlineUserGroup, color: "text-amber-500 bg-amber-50 dark:bg-amber-950/40" }
        ].map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 p-6 rounded-2xl shadow-sm flex items-center justify-between transition-colors">
              <div>
                <span className="text-sm font-semibold text-slate-400 dark:text-slate-500 block mb-1">{card.label}</span>
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{card.value}</span>
              </div>
              <div className={`p-3.5 rounded-xl ${card.color}`}>
                <Icon size={24} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts & Activities Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        
        {/* SVG Analytics Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 p-6 rounded-2xl shadow-sm lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <HiOutlineChartBar className="text-primary-500" />
              <span>Revenue Growth (6-Month Trend)</span>
            </h3>
            <span className="text-xs font-semibold text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-md">+24.5% MoM</span>
          </div>
          <div className="h-56 w-full flex items-end justify-between pt-6 px-4">
            {[
              { month: 'Jan', revenue: 60, val: '$12.4k' },
              { month: 'Feb', revenue: 45, val: '$9.1k' },
              { month: 'Mar', revenue: 75, val: '$15.8k' },
              { month: 'Apr', revenue: 90, val: '$19.2k' },
              { month: 'May', revenue: 65, val: '$14.0k' },
              { month: 'Jun', revenue: 100, val: '$22.5k' }
            ].map((d, i) => (
              <div key={i} className="flex flex-col items-center space-y-2 w-1/8 group">
                <span className="text-[10px] font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">{d.val}</span>
                <div className="relative w-10 bg-slate-100 dark:bg-slate-800 rounded-lg h-36 flex items-end overflow-hidden">
                  <div
                    className="w-full bg-gradient-to-t from-primary-600 to-secondary-500 rounded-lg transition-all duration-1000 group-hover:brightness-110"
                    style={{ height: `${d.revenue}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Bookings Feed */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 p-6 rounded-2xl shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            Recent Bookings
          </h3>
          <div className="space-y-4">
            {bookings.slice(0, 4).map((b, i) => (
              <div key={i} className="text-xs space-y-1 pb-3 border-b border-slate-100 last:border-0 dark:border-slate-800">
                <div className="flex justify-between items-center">
                  <span className="font-mono font-bold text-primary-600 dark:text-primary-400">{b.id}</span>
                  <span className="text-slate-400 font-semibold">{b.bookingDate}</span>
                </div>
                <div className="font-bold text-slate-800 dark:text-slate-200 line-clamp-1">{b.eventTitle}</div>
                <div className="flex justify-between text-slate-400">
                  <span>{b.ticketQuantity} ticket(s)</span>
                  <span className="font-bold text-slate-900 dark:text-white">${b.totalPrice.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Events Table Header & Quick Search */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Manage Catalog ({filteredEvents.length})
          </h3>
          
          <div className="relative w-full sm:w-64">
            <HiMagnifyingGlass className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search catalog..."
              value={tableSearch}
              onChange={(e) => setTableSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-primary-500 text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-950 text-slate-400 font-bold uppercase tracking-wider text-xs">
              <tr>
                <th className="px-6 py-3.5">Event Title</th>
                <th className="px-6 py-3.5">Category</th>
                <th className="px-6 py-3.5">Date</th>
                <th className="px-6 py-3.5">Price</th>
                <th className="px-6 py-3.5">Seats</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {filteredEvents.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                    <Link to={`/events/${e.id}`} className="hover:text-primary-600 transition-colors">{e.title}</Link>
                  </td>
                  <td className="px-6 py-4 font-medium text-xs">
                    <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 rounded-md font-semibold">{e.category}</span>
                  </td>
                  <td className="px-6 py-4 text-xs font-mono">{e.date}</td>
                  <td className="px-6 py-4 font-semibold">${e.price.toFixed(2)}</td>
                  <td className="px-6 py-4 text-xs">{e.availableSeats} left</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end items-center space-x-2">
                      <Link to={`/admin/edit/${e.id}`}>
                        <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-primary-600 rounded-lg transition-colors" title="Edit Event">
                          <HiOutlinePencilSquare size={18} />
                        </button>
                      </Link>
                      <button
                        onClick={() => handleDelete(e.id)}
                        className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-red-500 rounded-lg transition-colors"
                        title="Delete Event"
                      >
                        <HiOutlineTrash size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminDashboard;
