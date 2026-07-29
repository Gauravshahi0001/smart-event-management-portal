import React, { useState, useEffect } from 'react';
import Button from './Button';
import Input from './Input';

const CATEGORIES = [
  'Technology',
  'Music',
  'Business',
  'Food & Drinks',
  'Sports & Wellness',
  'Arts & Culture'
];

const EventForm = ({ initialData, onSubmit, submitLabel = 'Submit', showResetButton = false }) => {
  const getInitialState = (data) => ({
    title: data?.title || '',
    description: data?.description || '',
    category: data?.category || 'Technology',
    venue: data?.venue || data?.location || '',
    location: data?.location || data?.venue || '',
    date: data?.date || '',
    time: data?.time || '',
    price: data?.price !== undefined ? data.price.toString() : '',
    image: data?.image || '',
    availableSeats: data?.availableSeats !== undefined ? data.availableSeats.toString() : '',
    organizer: data?.organizer || ''
  });

  const [formData, setFormData] = useState(() => getInitialState(initialData));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData(getInitialState(initialData));
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleReset = () => {
    setFormData(getInitialState(initialData));
    setErrors({});
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.venue.trim()) newErrors.venue = 'Venue/Location is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time.trim()) newErrors.time = 'Time description is required';
    if (formData.price === '' || isNaN(formData.price)) newErrors.price = 'Valid price is required';
    if (!formData.image.trim()) newErrors.image = 'Image URL is required';
    if (formData.availableSeats === '' || isNaN(formData.availableSeats)) newErrors.availableSeats = 'Seats number is required';
    if (!formData.organizer.trim()) newErrors.organizer = 'Organizer is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...formData,
      location: formData.venue
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 p-6 sm:p-8 rounded-2xl shadow-sm transition-colors">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* Title */}
        <Input
          label="Event Title"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          error={errors.title}
          placeholder="e.g. Virtual Tech Summit 2026"
        />

        {/* Organizer */}
        <Input
          label="Organizer Name"
          id="organizer"
          name="organizer"
          value={formData.organizer}
          onChange={handleChange}
          error={errors.organizer}
          placeholder="e.g. InnovateTech Group"
        />

        {/* Category */}
        <div className="w-full">
          <label htmlFor="category" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Category
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="block w-full rounded-xl transition-all duration-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-slate-900 dark:text-slate-100 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none"
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Venue/Location */}
        <Input
          label="Venue / Location"
          id="venue"
          name="venue"
          value={formData.venue}
          onChange={handleChange}
          error={errors.venue}
          placeholder="e.g. Lincoln Center, NYC or Online Stream"
        />

        {/* Date */}
        <Input
          label="Event Date"
          id="date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          error={errors.date}
        />

        {/* Time Description */}
        <Input
          label="Event Time"
          id="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          error={errors.time}
          placeholder="e.g. 09:00 AM - 04:00 PM"
        />

        {/* Ticket Price */}
        <Input
          label="Ticket Price ($)"
          id="price"
          name="price"
          type="number"
          step="0.01"
          min="0"
          value={formData.price}
          onChange={handleChange}
          error={errors.price}
          placeholder="e.g. 49.99 (0 for free)"
        />

        {/* Available Seats */}
        <Input
          label="Total Available Seats"
          id="availableSeats"
          name="availableSeats"
          type="number"
          min="1"
          value={formData.availableSeats}
          onChange={handleChange}
          error={errors.availableSeats}
          placeholder="e.g. 150"
        />

        {/* Image URL */}
        <div className="md:col-span-2">
          <Input
            label="Banner Image URL"
            id="image"
            name="image"
            value={formData.image}
            onChange={handleChange}
            error={errors.image}
            placeholder="e.g. https://images.unsplash.com/photo-1540575467063-178a50c2df87..."
          />
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label htmlFor="description" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Event Description
          </label>
          <textarea
            id="description"
            name="description"
            rows="5"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe what attendees can expect, scheduled talks, guest benefits..."
            className={`block w-full rounded-xl transition-all duration-200 bg-white dark:bg-slate-900 border p-4 text-slate-900 dark:text-slate-100 placeholder-slate-400
              ${errors.description 
                ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
                : 'border-slate-200 dark:border-slate-800 focus:border-primary-500 focus:ring-primary-500'
              } focus:ring-2 focus:ring-opacity-20 outline-none`}
          />
          {errors.description && (
            <p className="mt-1.5 text-sm text-red-500 font-medium">{errors.description}</p>
          )}
        </div>
      </div>

      <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
        {showResetButton && (
          <Button type="button" onClick={handleReset} variant="outline">
            Reset Form
          </Button>
        )}
        <Button type="submit" variant="primary" className="px-8">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
};

export default EventForm;
