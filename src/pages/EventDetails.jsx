import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { 
  HiOutlineCalendar, 
  HiOutlineMapPin, 
  HiOutlineUser, 
  HiOutlineTicket, 
  HiStar, 
  HiOutlineClock,
  HiOutlineShare,
  HiOutlineCheckCircle,
  HiOutlineArrowLeft,
  HiOutlineGlobeAlt,
  HiOutlineIdentification
} from 'react-icons/hi2';
import { FaTwitter, FaWhatsapp, FaLink } from 'react-icons/fa';
import Button from '../components/Button';
import EventCard from '../components/EventCard';

const EventDetails = () => {
  const { id } = useParams();
  const { events, showToast } = useApp();
  const navigate = useNavigate();

  // Find event
  const event = events.find(e => e.id === parseInt(id) || e.id === id);

  if (!event) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">Event Not Found</h2>
        <p className="text-slate-500 mb-6">The event you are looking for might have been removed or doesn't exist.</p>
        <Link to="/events">
          <Button variant="primary">Back to Events</Button>
        </Link>
      </div>
    );
  }

  const {
    title,
    description,
    category,
    date,
    time,
    venue,
    location,
    organizer,
    price,
    availableSeats,
    rating,
    image,
    highlights = ["Interactive Q&A Session", "Networking Breaks", "Certificate of Participation"],
    ageLimit = "18+",
    languages = ["English"],
    duration = "4 Hours"
  } = event;

  // Find related events (same category, not this event)
  const relatedEvents = events
    .filter(e => e.category === category && e.id !== event.id)
    .slice(0, 3);

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const handleShareCopy = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast("Event link copied to clipboard!", 'success');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-300"
    >
      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
        >
          <HiOutlineArrowLeft size={16} />
          <span>Back</span>
        </button>
      </div>

      {/* Banner */}
      <div className="relative h-[320px] md:h-[480px] w-full rounded-3xl overflow-hidden shadow-xl mb-8 border border-slate-200/50 dark:border-slate-800">
        <img
          src={image}
          alt={title}
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80"; }}
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent" />
        
        {/* Banner Details Overlay */}
        <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 text-white">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-block px-3.5 py-1 bg-primary-600 text-white text-xs font-bold rounded-full shadow-md">
              {category}
            </span>
            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-white/20">
              {duration}
            </span>
          </div>
          <h1 className="text-2xl md:text-5xl font-extrabold tracking-tight leading-tight mb-3">
            {title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm text-slate-200">
            <div className="flex items-center space-x-1">
              <HiOutlineCalendar size={16} className="text-primary-400" />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center space-x-1">
              <HiOutlineMapPin size={16} className="text-secondary-400" />
              <span>{(venue || location).split(',')[0]}</span>
            </div>
            <div className="flex items-center text-amber-400 space-x-1">
              <HiStar size={16} fill="currentColor" />
              <span>{rating.toFixed(1)} Rating</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
        {/* Left Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Description */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 p-6 md:p-8 rounded-2xl shadow-sm">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-4">
              About the Event
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed dark:text-slate-300 whitespace-pre-line">
              {description}
            </p>
          </div>

          {/* Event Highlights */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 p-6 md:p-8 rounded-2xl shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              Event Highlights
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850">
                  <HiOutlineCheckCircle size={20} className="text-primary-500 shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Event Requirements & Info */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 p-6 md:p-8 rounded-2xl shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              Event Rules & Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850 text-center">
                <HiOutlineIdentification size={24} className="text-primary-500 mx-auto mb-2" />
                <div className="text-xs text-slate-400 font-medium">Age Limit</div>
                <div className="font-bold text-slate-800 dark:text-white text-sm mt-0.5">{ageLimit}</div>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850 text-center">
                <HiOutlineGlobeAlt size={24} className="text-secondary-500 mx-auto mb-2" />
                <div className="text-xs text-slate-400 font-medium">Languages</div>
                <div className="font-bold text-slate-800 dark:text-white text-sm mt-0.5">{languages.join(', ')}</div>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850 text-center">
                <HiOutlineClock size={24} className="text-accent-500 mx-auto mb-2" />
                <div className="text-xs text-slate-400 font-medium">Duration</div>
                <div className="font-bold text-slate-800 dark:text-white text-sm mt-0.5">{duration}</div>
              </div>
            </div>
          </div>

          {/* Organizer Bio */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 p-6 md:p-8 rounded-2xl shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              Organizer Information
            </h2>
            <div className="flex items-center space-x-4">
              <div className="p-3.5 bg-secondary-50 dark:bg-secondary-950/40 text-secondary-600 dark:text-secondary-400 rounded-xl">
                <HiOutlineUser size={30} />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 dark:text-white text-base">
                  {organizer}
                </h4>
                <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold tracking-wide uppercase mt-0.5">
                  Verified Host Organization
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Sidebar */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 p-6 rounded-2xl shadow-md sticky top-24">
            <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
              Ticket Details
            </div>
            
            {/* Price */}
            <div className="mb-4">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {price === 0 ? 'Free' : `$${price.toFixed(2)}`}
              </span>
              {price > 0 && <span className="text-sm font-semibold text-slate-400 dark:text-slate-500 ml-1">/ person</span>}
            </div>

            {/* Specs Summary */}
            <div className="space-y-3.5 border-t border-b border-slate-100 dark:border-slate-800/80 py-4 mb-6 text-sm">
              <div className="flex items-start space-x-3">
                <HiOutlineCalendar size={18} className="text-primary-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-800 dark:text-white">Date</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <HiOutlineClock size={18} className="text-primary-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-800 dark:text-white">Time</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{time}</div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <HiOutlineMapPin size={18} className="text-secondary-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-800 dark:text-white">Venue</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{venue || location}</div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <HiOutlineTicket size={18} className="text-accent-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-800 dark:text-white">Availability</div>
                  <div className={`text-xs font-semibold ${availableSeats > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
                    {availableSeats > 0 ? `${availableSeats} tickets remaining` : 'Sold out'}
                  </div>
                </div>
              </div>
            </div>

            {/* Book Action */}
            {availableSeats > 0 ? (
              <Link to={`/booking/${id}`} className="block w-full mb-6">
                <Button variant="primary" className="w-full py-3.5 text-base">
                  Book Ticket Now
                </Button>
              </Link>
            ) : (
              <Button variant="primary" className="w-full py-3.5 text-base mb-6" disabled>
                Sold Out
              </Button>
            )}

            {/* Share Buttons */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
                Share Event
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleShareCopy}
                  className="flex-1 py-2 px-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-xl flex items-center justify-center space-x-1.5 transition-colors border border-slate-200 dark:border-slate-700"
                >
                  <FaLink size={13} />
                  <span>Copy Link</span>
                </button>
                <a
                  href={`https://twitter.com/intent/tweet?text=Checking out ${encodeURIComponent(title)} on SmartEvent!`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-750 text-sky-500 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors"
                >
                  <FaTwitter size={15} />
                </a>
                <a
                  href={`https://api.whatsapp.com/send?text=Check out this event: ${encodeURIComponent(title)} ${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-750 text-emerald-500 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors"
                >
                  <FaWhatsapp size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Events Section */}
      {relatedEvents.length > 0 && (
        <div className="border-t border-slate-200/50 dark:border-slate-800/60 pt-12">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            Similar Events You May Like
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedEvents.map(rev => (
              <EventCard key={rev.id} event={rev} />
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default EventDetails;
