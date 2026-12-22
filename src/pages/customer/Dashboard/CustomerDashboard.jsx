import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, CalendarClock, Sparkles, CheckCircle2, Heart, ArrowRight } from 'lucide-react';
import StatCard from '../../../components/common/StatCard';
import StatusBadge from '../../../components/common/StatusBadge';
import BookingTimeline from '../../../components/common/BookingTimeline';
import { BOOKINGS_DATA } from '../../../data/mockData';
import { formatCurrency, formatDate } from '../../../utils/formatters';
import { useWishlist } from '../../../context/WishlistContext';
import { useAuth } from '../../../context/AuthContext';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const { count: wishlistCount } = useWishlist();
  const myBookings = BOOKINGS_DATA.filter((b) => b.CustomerId === 301 || b.CustomerId === user?.userId);
  const displayBookings = myBookings.length > 0 ? myBookings : BOOKINGS_DATA.slice(0, 2);
  const activeBooking = displayBookings.find((b) => b.BookingStatus === 'Active Rental') || displayBookings[0];

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-[#4A001D] text-[#FFF8EF] p-6 sm:p-8 border border-[#D4A33B]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#E8C77B] mb-1">Welcome Back</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold">
            {user?.fullName || 'Ananya Sharma'}
          </h2>
          <p className="text-xs sm:text-sm text-[#FFF8EF]/80 mt-1">
            Manage your upcoming celebrations, rental deliveries, refundable deposits, and wishlist.
          </p>
        </div>
        <Link to="/collections" className="btn-gold px-6 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 self-start sm:self-center">
          Browse Lehengas <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard title="Total Bookings" value={displayBookings.length + 1} icon={ShoppingBag} />
        <StatCard title="Upcoming Rentals" value="1" icon={CalendarClock} accent="gold" />
        <StatCard title="Active Rentals" value="1" icon={Sparkles} />
        <StatCard title="Completed Rentals" value="1" icon={CheckCircle2} accent="gold" />
        <StatCard title="Wishlist Count" value={wishlistCount} icon={Heart} />
      </div>

      {/* Active Rental Tracking */}
      {activeBooking && (
        <div className="luxury-card rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#A07219] font-semibold">Live Rental Tracker</p>
              <h3 className="font-display text-xl font-semibold text-[#4A001D]">
                {activeBooking.BookingNumber} — {activeBooking.LehengaName}
              </h3>
            </div>
            <StatusBadge status={activeBooking.BookingStatus} />
          </div>
          <BookingTimeline currentStatus={activeBooking.BookingStatus} />
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#E9D8C0] text-xs text-[#5C444A]">
            <span>Rental Window: <strong className="text-[#24151A]">{formatDate(activeBooking.RentalStartDate)} – {formatDate(activeBooking.RentalEndDate)}</strong></span>
            <span>Total Paid: <strong className="text-[#4A001D]">{formatCurrency(activeBooking.TotalAmount)}</strong></span>
            <Link to="/customer/bookings" className="font-semibold text-[#4A001D] hover:text-[#A07219]">
              View Booking Details →
            </Link>
          </div>
        </div>
      )}

      {/* Recent Bookings */}
      <div className="luxury-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-xl font-semibold text-[#4A001D]">Recent Bookings</h3>
          <Link to="/customer/bookings" className="text-xs font-semibold text-[#A07219] hover:text-[#4A001D]">
            View All →
          </Link>
        </div>
        <div className="space-y-3">
          {displayBookings.map((b) => (
            <div key={b.BookingId} className="flex flex-wrap items-center gap-4 p-3.5 rounded-xl bg-[#FFF8EF] border border-[#E9D8C0]">
              <img src={b.LehengaImage} alt={b.LehengaName} className="w-12 h-16 rounded-lg object-cover" />
              <div className="flex-1 min-w-[180px]">
                <p className="font-display text-sm font-semibold text-[#4A001D]">{b.LehengaName}</p>
                <p className="text-xs text-[#5C444A]">{b.BookingNumber} • Size {b.SizeCode} • {formatDate(b.RentalStartDate)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-[#4A001D]">{formatCurrency(b.TotalAmount)}</p>
                <StatusBadge status={b.BookingStatus} className="mt-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
