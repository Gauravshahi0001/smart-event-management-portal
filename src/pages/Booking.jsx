import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { 
  HiOutlineCheckCircle, 
  HiOutlineTicket, 
  HiOutlineCalendarDays, 
  HiOutlineMapPin, 
  HiMinus, 
  HiPlus, 
  HiOutlineCreditCard, 
  HiOutlineDevicePhoneMobile, 
  HiOutlineBuildingLibrary, 
  HiOutlineWallet,
  HiOutlineQrCode,
  HiOutlineArrowDownTray
} from 'react-icons/hi2';
import Modal from '../components/Modal';
import Button from '../components/Button';

const Booking = () => {
  const { id: paramId } = useParams();
  const [searchParams] = useSearchParams();
  const { events, currentUser, bookTickets, validatePromoCode, showToast } = useApp();
  const navigate = useNavigate();

  const eventId = parseInt(paramId || searchParams.get('eventId'));
  const event = events.find(e => e.id === eventId);

  const [quantity, setQuantity] = useState(1);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('credit_card');
  const [loading, setLoading] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Authenticate / Redirect Check
  useEffect(() => {
    if (!currentUser) {
      navigate(`/login?redirect=${encodeURIComponent(`/booking/${eventId || ''}`)}`);
    }
  }, [currentUser, navigate, eventId]);

  if (!event) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">Event Not Found</h2>
        <p className="text-slate-500 mb-6 font-medium">Please select a valid event to book tickets.</p>
        <Link to="/events">
          <Button variant="primary">Browse Events</Button>
        </Link>
      </div>
    );
  }

  // Cost Calculations
  const baseSubtotal = event.price * quantity;
  const discountPercent = appliedPromo ? appliedPromo.discountPercent : 0;
  const discountAmount = (baseSubtotal * discountPercent) / 100;
  const discountedSubtotal = baseSubtotal - discountAmount;
  const convenienceFee = event.price > 0 ? 4.99 : 0.00;
  const gstAmount = parseFloat((discountedSubtotal * 0.18).toFixed(2));
  const grandTotal = parseFloat((discountedSubtotal + convenienceFee + gstAmount).toFixed(2));

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = validatePromoCode(promoInput);
    if (res.valid) {
      setAppliedPromo({ code: promoInput.toUpperCase(), discountPercent: res.discountPercent });
      showToast(res.message, 'success');
    } else {
      showToast(res.message, 'error');
    }
  };

  const handleBooking = () => {
    setLoading(true);
    setTimeout(() => {
      const result = bookTickets({
        eventId: event.id,
        ticketQuantity: quantity,
        paymentMethod,
        promoCode: appliedPromo?.code || '',
        discountPercent: appliedPromo?.discountPercent || 0
      });
      setLoading(false);
      if (result.success) {
        setConfirmedBooking(result.booking);
        setSuccessModalOpen(true);
      }
    }, 1000);
  };

  const handleDownloadTicket = () => {
    showToast(`Downloading Ticket PDF for Booking ${confirmedBooking?.id}...`, 'info');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors duration-300"
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Complete Ticket Checkout
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
          Select ticket quantities, apply discount codes, and choose payment methods below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Event Overview & Options */}
        <div className="lg:col-span-7 space-y-6">
          {/* Selected Event Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row gap-5">
            <img src={event.image} alt={event.title} className="w-full sm:w-36 aspect-video sm:aspect-square object-cover rounded-xl shrink-0" />
            <div className="flex-1 space-y-2">
              <span className="px-2.5 py-0.5 text-[11px] font-bold bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 rounded-md">
                {event.category}
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{event.title}</h3>
              <div className="space-y-1 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center space-x-1.5">
                  <HiOutlineCalendarDays size={14} className="text-primary-500" />
                  <span>{new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })} ({event.time})</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <HiOutlineMapPin size={14} className="text-secondary-500 shrink-0" />
                  <span className="line-clamp-1">{event.venue || event.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Ticket Quantity Selector */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-2xl p-6 shadow-sm flex items-center justify-between">
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-base">Ticket Quantity</h4>
              <p className="text-xs text-slate-400 dark:text-slate-500">{event.availableSeats} seats available</p>
            </div>

            <div className="flex items-center space-x-3 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 rounded-xl border border-slate-200/60 dark:border-slate-800">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1 || loading}
                className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white disabled:opacity-30"
              >
                <HiMinus size={16} />
              </button>
              <span className="w-6 text-center font-bold text-slate-900 dark:text-white text-base">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(event.availableSeats, quantity + 1))}
                disabled={quantity >= event.availableSeats || loading}
                className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white disabled:opacity-30"
              >
                <HiPlus size={16} />
              </button>
            </div>
          </div>

          {/* Payment Methods Selection */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-2xl p-6 shadow-sm space-y-4">
            <h4 className="font-bold text-slate-900 dark:text-white text-base mb-1">Select Payment Method</h4>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'credit_card', label: 'Credit/Debit Card', icon: HiOutlineCreditCard },
                { id: 'upi', label: 'Instant UPI', icon: HiOutlineDevicePhoneMobile },
                { id: 'net_banking', label: 'Net Banking', icon: HiOutlineBuildingLibrary },
                { id: 'wallet', label: 'Digital Wallet', icon: HiOutlineWallet }
              ].map(method => {
                const Icon = method.icon;
                const active = paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={`flex items-center space-x-3 p-3.5 rounded-xl border text-left transition-all ${
                      active
                        ? 'bg-primary-50/70 dark:bg-primary-950/30 border-primary-500 text-primary-600 dark:text-primary-400 font-bold ring-2 ring-primary-500/10'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-medium'
                    }`}
                  >
                    <Icon size={20} className={active ? 'text-primary-500' : 'text-slate-400'} />
                    <span className="text-xs sm:text-sm">{method.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Pricing Summary & Checkout */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-md">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
              Booking Summary
            </h3>

            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} className="mb-6">
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Have a Promo Code?</label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="e.g. SAVE20"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs uppercase bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-primary-500 text-slate-900 dark:text-slate-100"
                />
                <Button type="submit" variant="outline" size="sm">Apply</Button>
              </div>
              {appliedPromo && (
                <div className="mt-2 text-xs font-bold text-green-500 flex items-center justify-between">
                  <span>Code '{appliedPromo.code}' Applied!</span>
                  <button type="button" onClick={() => setAppliedPromo(null)} className="text-slate-400 underline">Remove</button>
                </div>
              )}
            </form>

            {/* Breakdown Costs */}
            <div className="space-y-3 text-xs sm:text-sm mb-6">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Tickets Base Price ({quantity}x)</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">${baseSubtotal.toFixed(2)}</span>
              </div>

              {appliedPromo && (
                <div className="flex justify-between text-green-600 dark:text-green-400">
                  <span>Promo Discount ({appliedPromo.discountPercent}%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Convenience Fee</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">${convenienceFee.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>GST / Taxes (18%)</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">${gstAmount.toFixed(2)}</span>
              </div>

              <div className="flex justify-between font-extrabold text-slate-900 dark:text-white text-base pt-3 border-t border-slate-100 dark:border-slate-800">
                <span>Grand Total</span>
                <span className="text-primary-600 dark:text-primary-400 text-xl">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Book Button */}
            <Button
              onClick={handleBooking}
              variant="primary"
              className="w-full py-3.5 text-base font-bold shadow-lg shadow-primary-600/20"
              loading={loading}
            >
              Book Ticket Now
            </Button>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <Modal
        isOpen={successModalOpen}
        onClose={() => setSuccessModalOpen(false)}
        title="Booking Confirmed!"
        closeOnOverlay={false}
      >
        {confirmedBooking && (
          <div className="text-center py-2 space-y-4">
            <div className="inline-flex p-3.5 bg-green-50 dark:bg-green-950/40 text-green-500 rounded-full animate-bounce">
              <HiOutlineCheckCircle size={48} />
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Booking ID: {confirmedBooking.id}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Your digital passes for <strong>{confirmedBooking.eventTitle}</strong> are ready!
              </p>
            </div>

            {/* Dummy QR Code Container */}
            <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 inline-block mx-auto">
              <div className="w-36 h-36 bg-white p-2.5 rounded-xl shadow-inner mx-auto flex items-center justify-center border border-slate-200">
                {/* SVG QR Code Illustration */}
                <svg className="w-full h-full text-slate-900" viewBox="0 0 100 100" fill="currentColor">
                  <rect x="0" y="0" width="30" height="30" />
                  <rect x="5" y="5" width="20" height="20" fill="white" />
                  <rect x="10" y="10" width="10" height="10" />
                  
                  <rect x="70" y="0" width="30" height="30" />
                  <rect x="75" y="5" width="20" height="20" fill="white" />
                  <rect x="80" y="10" width="10" height="10" />

                  <rect x="0" y="70" width="30" height="30" />
                  <rect x="5" y="75" width="20" height="20" fill="white" />
                  <rect x="10" y="80" width="10" height="10" />

                  <rect x="40" y="10" width="15" height="15" />
                  <rect x="40" y="40" width="20" height="20" />
                  <rect x="70" y="40" width="15" height="20" />
                  <rect x="10" y="40" width="15" height="15" />
                  <rect x="40" y="70" width="20" height="15" />
                  <rect x="70" y="70" width="15" height="15" />
                </svg>
              </div>
              <div className="text-[10px] font-mono text-slate-400 mt-2 uppercase font-bold">Scan at entrance gate</div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <Button onClick={handleDownloadTicket} variant="outline" size="sm" className="flex items-center justify-center space-x-1">
                <HiOutlineArrowDownTray size={16} />
                <span>Download Ticket</span>
              </Button>
              <Button onClick={() => navigate('/history')} variant="primary" size="sm" className="flex items-center justify-center space-x-1">
                <HiOutlineTicket size={16} />
                <span>My Bookings</span>
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </motion.div>
  );
};

export default Booking;
