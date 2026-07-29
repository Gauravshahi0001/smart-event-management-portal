import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineCalendar, HiOutlineMapPin, HiOutlineStar } from 'react-icons/hi2';
import Button from './Button';

const EventCard = ({ event, layout = 'grid' }) => {
  const {
    id,
    title,
    description,
    category,
    date,
    location,
    organizer,
    price,
    availableSeats,
    rating,
    image
  } = event;

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  if (layout === 'list') {
    return (
      <motion.div
        whileHover={{ y: -3 }}
        className="flex flex-col md:flex-row bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 w-full"
      >
        {/* Cover Image */}
        <div className="relative md:w-64 aspect-video md:aspect-auto overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
          <img
            src={image}
            alt={title}
            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80"; }}
            className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
          />
          <span className="absolute top-3 left-3 px-3 py-1 text-xs font-bold bg-white/90 dark:bg-slate-900/90 text-primary-600 dark:text-primary-400 rounded-full shadow-sm backdrop-blur-sm">
            {category}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold mb-2">
              <div className="flex items-center text-amber-500 space-x-1">
                <HiOutlineStar size={16} fill="currentColor" />
                <span>{rating.toFixed(1)}</span>
                <span className="text-slate-400 ml-2">• {organizer}</span>
              </div>
              <span className={`px-2 py-0.5 rounded-md ${
                availableSeats > 20
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  : 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400'
              }`}>
                {availableSeats > 0 ? `${availableSeats} Seats` : 'Sold Out'}
              </span>
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 hover:text-primary-600 transition-colors">
              <Link to={`/events/${id}`}>{title}</Link>
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
              {description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800/80">
            <div className="flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center space-x-1.5">
                <HiOutlineCalendar size={15} className="text-primary-500" />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <HiOutlineMapPin size={15} className="text-secondary-500" />
                <span className="line-clamp-1">{location.split(',')[0]}</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 shrink-0">
              <div className="text-right">
                <div className="text-xs text-slate-400 font-medium">Price</div>
                <div className="text-base font-extrabold text-slate-900 dark:text-white">
                  {price === 0 ? 'Free' : `$${price.toFixed(2)}`}
                </div>
              </div>

              <div className="flex space-x-2">
                <Link to={`/events/${id}`}>
                  <Button variant="outline" size="sm">Details</Button>
                </Link>
                {availableSeats > 0 ? (
                  <Link to={`/booking/${id}`}>
                    <Button variant="primary" size="sm">Book Ticket</Button>
                  </Link>
                ) : (
                  <Button variant="primary" size="sm" disabled>Sold Out</Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="flex flex-col bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:border-primary-500/20 dark:hover:border-primary-400/20 transition-all duration-300 h-full"
    >
      {/* Event Image & Badge */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={image}
          alt={title}
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80"; }}
          className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 px-3 py-1 text-xs font-bold bg-white/90 dark:bg-slate-900/90 text-primary-600 dark:text-primary-400 rounded-full shadow-sm backdrop-blur-sm border border-white/20">
          {category}
        </span>
        {price === 0 ? (
          <span className="absolute bottom-3 right-3 px-3 py-1 text-xs font-extrabold bg-green-500 text-white rounded-full shadow-md">
            FREE
          </span>
        ) : (
          <span className="absolute bottom-3 right-3 px-3 py-1 text-sm font-extrabold bg-slate-950/80 text-white rounded-full shadow-md backdrop-blur-sm">
            ${price.toFixed(2)}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5">
        {/* Rating and Seats */}
        <div className="flex items-center justify-between text-xs font-semibold mb-2.5">
          <div className="flex items-center text-amber-500 space-x-1">
            <HiOutlineStar size={16} fill="currentColor" />
            <span>{rating.toFixed(1)}</span>
          </div>
          <span className={`px-2 py-0.5 rounded-md ${
            availableSeats > 20
              ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              : availableSeats > 0
              ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400'
              : 'bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400'
          }`}>
            {availableSeats > 0 ? `${availableSeats} Seats Left` : 'Sold Out'}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1 mb-1 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
          <Link to={`/events/${id}`}>{title}</Link>
        </h3>
        
        <p className="text-xs text-slate-400 dark:text-slate-500 font-medium mb-3">
          By {organizer}
        </p>

        {/* Description */}
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 flex-1">
          {description}
        </p>

        {/* Date and Location Info */}
        <div className="space-y-2 mb-5 border-t border-slate-100 dark:border-slate-800/80 pt-3 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center space-x-2">
            <HiOutlineCalendar size={15} className="text-primary-500" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center space-x-2">
            <HiOutlineMapPin size={15} className="text-secondary-500 shrink-0" />
            <span className="line-clamp-1">{location.split(',')[0]}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2 mt-auto">
          <Link to={`/events/${id}`} className="w-full">
            <Button variant="outline" size="sm" className="w-full">
              Details
            </Button>
          </Link>
          {availableSeats > 0 ? (
            <Link to={`/booking/${id}`} className="w-full">
              <Button variant="primary" size="sm" className="w-full">
                Book Ticket
              </Button>
            </Link>
          ) : (
            <Button variant="primary" size="sm" className="w-full" disabled>
              Sold Out
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;
