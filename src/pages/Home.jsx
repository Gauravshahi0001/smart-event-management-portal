import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { HiOutlineShieldCheck, HiOutlineClock, HiOutlineTicket } from 'react-icons/hi2';

// Components
import Hero from '../components/Hero';
import EventCard from '../components/EventCard';
import CategoryCard from '../components/CategoryCard';
import FeatureCard from '../components/FeatureCard';
import StatsSection from '../components/StatsSection';
import Testimonial from '../components/Testimonial';
import CTASection from '../components/CTASection';

const Home = () => {
  const { events } = useApp();
  const navigate = useNavigate();

  // Get only featured events
  const featuredEvents = events.filter(e => e.featured).slice(0, 3);

  // Group events by category to count them
  const categoryCounts = events.reduce((acc, event) => {
    acc[event.category] = (acc[event.category] || 0) + 1;
    return acc;
  }, {});

  const categories = Object.keys(categoryCounts).map(name => ({
    name,
    count: categoryCounts[name]
  }));

  const handleCategoryClick = (categoryName) => {
    navigate(`/events?category=${encodeURIComponent(categoryName)}`);
  };

  return (
    <div className="space-y-4">
      {/* Hero Section */}
      <Hero />

      {/* Popular Categories */}
      <section className="py-16 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              Explore Popular Categories
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3 font-medium">
              Find workshops, seminars, concerts, and classes matching your interests.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, idx) => (
              <CategoryCard
                key={idx}
                name={cat.name}
                count={cat.count}
                onClick={() => handleCategoryClick(cat.name)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-16 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              Featured Events
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3 font-medium">
              Handpicked premium experiences happening around you this month.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              Why Book With Us?
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3 font-medium">
              Providing frictionless experience for both attendees and professional organizers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              title="Secured Transactions"
              description="Our ticketing matches top security practices to make reservation billing completely secure and direct."
              icon={HiOutlineShieldCheck}
              color="primary"
            />
            <FeatureCard
              title="Instant Digital Delivery"
              description="Upon confirmation, tickets and passes are generated on your history page with download capabilities."
              icon={HiOutlineTicket}
              color="secondary"
            />
            <FeatureCard
              title="Real-Time Updates"
              description="Get instant status alerts regarding schedule edits, venue shifts, or cancellations directly."
              icon={HiOutlineClock}
              color="accent"
            />
          </div>
        </div>
      </section>

      {/* Statistics */}
      <StatsSection />

      {/* Testimonials */}
      <Testimonial />

      {/* Call to Action */}
      <CTASection />
    </div>
  );
};

export default Home;
