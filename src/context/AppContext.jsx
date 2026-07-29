import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialEvents } from '../data/events';
import { initialBookings, initialUsers } from '../data/users';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Load dark mode from localStorage or system preference
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) return JSON.parse(saved);
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Load events
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('events');
    return saved ? JSON.parse(saved) : initialEvents;
  });

  // Load bookings
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('bookings');
    return saved ? JSON.parse(saved) : initialBookings;
  });

  // Load mock current user session
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  // Toast notification state
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success', duration = 3500) => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, duration);
  };

  // Sync dark mode class with html element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Sync data with localStorage
  useEffect(() => {
    localStorage.setItem('events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  // Actions
  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
    showToast(`Switched to ${!darkMode ? 'Dark' : 'Light'} Mode`, 'info');
  };

  const login = (email, password) => {
    const foundUser = initialUsers.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setCurrentUser(foundUser);
      showToast(`Welcome back, ${foundUser.name}!`, 'success');
      return { success: true, user: foundUser };
    }
    showToast("Invalid email or password.", 'error');
    return { success: false, message: "Invalid email or password." };
  };

  const register = (name, email, password, phone = '') => {
    if (initialUsers.some(u => u.email === email)) {
      showToast("Email is already registered.", 'error');
      return { success: false, message: "Email is already registered." };
    }
    const newUser = {
      id: Date.now(),
      name,
      email,
      phone,
      password,
      role: 'user'
    };
    setCurrentUser(newUser);
    showToast("Account created successfully!", 'success');
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
    showToast("Logged out successfully", 'info');
  };

  const addEvent = (eventData) => {
    const newEvent = {
      id: Date.now(),
      rating: 5.0,
      featured: false,
      availableSeats: parseInt(eventData.availableSeats) || 100,
      price: parseFloat(eventData.price) || 0.0,
      highlights: eventData.highlights || ["Interactive Q&A Session", "Networking Breaks", "Certificate of Participation"],
      ageLimit: eventData.ageLimit || "18+",
      languages: eventData.languages || ["English"],
      duration: eventData.duration || "4 Hours",
      venue: eventData.venue || eventData.location,
      ...eventData,
    };
    setEvents(prev => [newEvent, ...prev]);
    showToast("Event created successfully!", 'success');
    return newEvent;
  };

  const updateEvent = (id, eventData) => {
    setEvents(prev => prev.map(e => (e.id === parseInt(id) || e.id === id) ? {
      ...e,
      ...eventData,
      price: parseFloat(eventData.price),
      availableSeats: parseInt(eventData.availableSeats),
      venue: eventData.venue || eventData.location
    } : e));
    showToast("Event details updated!", 'success');
  };

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(e => e.id !== id));
    showToast("Event removed from catalog", 'info');
  };

  // Promo Code Validator
  const validatePromoCode = (code) => {
    const uppercaseCode = code.trim().toUpperCase();
    if (uppercaseCode === 'SAVE20') return { valid: true, discountPercent: 20, message: "20% Discount Applied!" };
    if (uppercaseCode === 'EARLYBIRD') return { valid: true, discountPercent: 15, message: "15% Early Bird Discount Applied!" };
    if (uppercaseCode === 'WELCOME10') return { valid: true, discountPercent: 10, message: "10% Welcome Discount Applied!" };
    return { valid: false, discountPercent: 0, message: "Invalid promo code" };
  };

  const bookTickets = ({ eventId, ticketQuantity, paymentMethod = 'credit_card', promoCode = '', discountPercent = 0 }) => {
    const targetEvent = events.find(e => e.id === eventId);
    if (!targetEvent) return { success: false, message: "Event not found." };
    if (targetEvent.availableSeats < ticketQuantity) {
      showToast("Not enough tickets available.", 'error');
      return { success: false, message: "Not enough tickets available." };
    }

    // Deduct seats
    setEvents(prev => prev.map(e => e.id === eventId ? { ...e, availableSeats: e.availableSeats - ticketQuantity } : e));

    const subtotal = targetEvent.price * ticketQuantity;
    const discountAmount = (subtotal * discountPercent) / 100;
    const discountedSubtotal = subtotal - discountAmount;
    const convenienceFee = targetEvent.price > 0 ? 4.99 : 0.00;
    const gstAmount = parseFloat((discountedSubtotal * 0.18).toFixed(2));
    const grandTotal = parseFloat((discountedSubtotal + convenienceFee + gstAmount).toFixed(2));

    const bookingId = `BK-${Math.floor(100000 + Math.random() * 900000)}`;

    const newBooking = {
      id: bookingId,
      eventId: targetEvent.id,
      eventTitle: targetEvent.title,
      eventDate: targetEvent.date,
      eventTime: targetEvent.time,
      eventVenue: targetEvent.venue || targetEvent.location,
      eventLocation: targetEvent.location,
      eventImage: targetEvent.image,
      ticketQuantity,
      subtotal,
      discountAmount,
      convenienceFee,
      gstAmount,
      totalPrice: grandTotal,
      paymentMethod,
      bookingDate: new Date().toISOString().split('T')[0],
      status: "Upcoming",
      qrCodeData: `SMARTEVENT:${bookingId}:${targetEvent.id}:${ticketQuantity}`
    };

    setBookings(prev => [newBooking, ...prev]);
    showToast("Booking Confirmed! Tickets added to history.", 'success');
    return { success: true, booking: newBooking };
  };

  const cancelBooking = (bookingId) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;

    // Refund seats
    setEvents(prev => prev.map(e => e.id === booking.eventId ? { ...e, availableSeats: e.availableSeats + booking.ticketQuantity } : e));

    // Update status
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'Cancelled' } : b));
    showToast(`Booking ${bookingId} cancelled`, 'info');
  };

  return (
    <AppContext.Provider value={{
      darkMode,
      toggleDarkMode,
      events,
      setEvents,
      bookings,
      currentUser,
      toast,
      showToast,
      login,
      register,
      logout,
      addEvent,
      updateEvent,
      deleteEvent,
      validatePromoCode,
      bookTickets,
      cancelBooking
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
