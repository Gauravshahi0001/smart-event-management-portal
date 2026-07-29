import React from 'react';
import { HiStar } from 'react-icons/hi';

const Testimonial = () => {
  const reviews = [
    {
      name: "Marcus Vance",
      role: "Lead Software Architect",
      quote: "The tech conferences I discovered on SmartEvent helped me network with developers from all over the world. Booking tickets was literally a two-click process!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Sophia Martinez",
      role: "Concert Organizer & Curator",
      quote: "As an event organizer, listing our boutique acoustic concerts here has driven a massive surge in sales. The analytics dashboard is incredibly clean and useful.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Dr. Ryan Sterling",
      role: "Founder, WellMind Wellness",
      quote: "Our health and yoga summits always sell out within days on this platform. The automated email reminders and clean receipt tracking keep our clients very happy.",
      rating: 4,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    }
  ];

  return (
    <section className="py-16 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            What Our Attendees Say
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 font-medium">
            Hear from developers, founders, organizers, and music lovers who use SmartEvent daily.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-slate-50 dark:bg-slate-950 border border-slate-200/40 dark:border-slate-800/50 p-6 rounded-2xl shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-300"
            >
              <div>
                {/* Rating stars */}
                <div className="flex text-amber-400 space-x-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <HiStar key={i} size={18} fill={i < rev.rating ? "currentColor" : "none"} className={i < rev.rating ? "text-amber-400" : "text-slate-300"} />
                  ))}
                </div>
                <p className="text-slate-600 dark:text-slate-300 italic text-sm leading-relaxed mb-6">
                  "{rev.quote}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="flex items-center space-x-3.5 border-t border-slate-200/50 dark:border-slate-800/40 pt-4">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-11 h-11 rounded-full object-cover shadow-sm"
                />
                <div>
                  <h4 className="font-bold text-sm text-slate-800 dark:text-white">
                    {rev.name}
                  </h4>
                  <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                    {rev.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
