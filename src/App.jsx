/*
----------------------------------------
Smart Event Management Portal
Frontend developed by Gaurav Kumar
React + Tailwind CSS + Framer Motion
----------------------------------------
*/
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Layout Components & Helpers
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import BackToTopButton from './components/BackToTopButton';
import Toast from './components/Toast';

// Pages
import Home from './pages/Home';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Booking from './pages/Booking';
import BookingHistory from './pages/BookingHistory';
import AdminDashboard from './pages/AdminDashboard';
import AddEvent from './pages/AddEvent';
import EditEvent from './pages/EditEvent';
import NotFound from './pages/NotFound';

function App() {
  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 relative">
          {/* Header Navigation */}
          <Navbar />
          
          {/* Main Views Container */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/events" element={<Events />} />
              <Route path="/events/:id" element={<EventDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/booking/:id" element={<Booking />} />
              <Route path="/history" element={<BookingHistory />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/add" element={<AddEvent />} />
              <Route path="/admin/add-event" element={<AddEvent />} />
              <Route path="/admin/edit/:id" element={<EditEvent />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          
          {/* Footer Navigation */}
          <Footer />

          {/* Toast Overlay & Back To Top */}
          <Toast />
          <BackToTopButton />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
