import React from 'react';
import { HiMinus, HiPlus } from 'react-icons/hi';
import { HiOutlineCalendarDays, HiOutlineMapPin } from 'react-icons/hi2';
import Button from './Button';

const BookingCard = ({
  event,
  quantity,
  onQuantityChange,
  onProceed,
  loading = false
}) => {
  const { title, date, location, price, availableSeats } = event;

  const subtotal = price * quantity;
  const processingFee = price > 0 ? 4.99 : 0.00;
  const total = subtotal + processingFee;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-md transition-colors duration-300">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
        Order Summary
      </h3>

      {/* Selected Event Details */}
      <div className="mb-6">
        <h4 className="font-extrabold text-slate-850 dark:text-white text-base mb-2">{title}</h4>
        <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center space-x-1.5">
            <HiOutlineCalendarDays size={14} className="text-primary-500" />
            <span>{new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <HiOutlineMapPin size={14} className="text-secondary-500 shrink-0" />
            <span className="line-clamp-1">{location}</span>
          </div>
        </div>
      </div>

      {/* Quantity Select */}
      <div className="flex items-center justify-between py-3.5 border-t border-b border-slate-100 dark:border-slate-850 mb-6">
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-350">Tickets Quantity</span>
        <div className="flex items-center space-x-3 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-200/50 dark:border-slate-800/50">
          <button
            onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            className="p-1 text-slate-500 hover:text-slate-800 dark:hover:text-white disabled:opacity-30"
            disabled={quantity <= 1 || loading}
          >
            <HiMinus size={14} />
          </button>
          <span className="w-5 text-center font-bold text-slate-900 dark:text-white text-sm">
            {quantity}
          </span>
          <button
            onClick={() => onQuantityChange(Math.min(availableSeats, quantity + 1))}
            className="p-1 text-slate-500 hover:text-slate-800 dark:hover:text-white disabled:opacity-30"
            disabled={quantity >= availableSeats || loading}
          >
            <HiPlus size={14} />
          </button>
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="space-y-3 mb-6 text-sm">
        <div className="flex justify-between text-slate-500 dark:text-slate-400">
          <span>Ticket price ({quantity}x)</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-slate-500 dark:text-slate-400">
          <span>Processing Fee</span>
          <span>${processingFee.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-extrabold text-slate-900 dark:text-white text-base pt-2.5 border-t border-slate-100 dark:border-slate-850">
          <span>Total</span>
          <span className="text-primary-600 dark:text-primary-400">${total.toFixed(2)}</span>
        </div>
      </div>

      {/* Book Button */}
      <Button
        onClick={onProceed}
        variant="primary"
        className="w-full py-3"
        loading={loading}
      >
        Confirm Reservation
      </Button>

      <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-4 leading-relaxed">
        All tickets are subject to organizer guidelines. Digital passes will be generated immediately after payment approval.
      </p>
    </div>
  );
};

export default BookingCard;
