import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  Star,
  MapPin,
  ShieldCheck,
  Truck,
  Sparkles,
  CalendarDays,
  CheckCircle2,
  ArrowLeft,
  Ticket,
} from 'lucide-react';
import { LEHENGAS_DATA, REVIEWS_DATA, COUPONS_DATA, ADDRESSES_DATA } from '../../../data/mockData';
import { formatCurrency, daysBetween } from '../../../utils/formatters';
import { useWishlist } from '../../../context/WishlistContext';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import ConfirmModal from '../../../components/modals/ConfirmModal';
import StatusBadge from '../../../components/common/StatusBadge';

const LehengaDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();

  const lehenga = LEHENGAS_DATA.find((l) => String(l.LehengaId) === String(id)) || LEHENGAS_DATA[0];
  const reviews = REVIEWS_DATA.filter((r) => r.LehengaId === lehenga.LehengaId);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(lehenga.Sizes?.[0]?.SizeCode || 'M');
  const [startDate, setStartDate] = useState('2027-01-18');
  const [endDate, setEndDate] = useState('2027-01-20');
  const [availabilityChecked, setAvailabilityChecked] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);

  // Booking Flow Modal
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1); // 1: Address & Coupon, 2: Payment, 3: Confirmed
  const [selectedAddress, setSelectedAddress] = useState(ADDRESSES_DATA[0]?.AddressId);
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  const duration = Math.max(3, daysBetween(startDate, endDate));
  const baseRent =
    duration >= 7
      ? lehenga.RentalPricing?.find((p) => p.DurationDays === 7)?.Price || Math.round(lehenga.RentalPrice * 1.55)
      : duration >= 5
      ? lehenga.RentalPricing?.find((p) => p.DurationDays === 5)?.Price || Math.round(lehenga.RentalPrice * 1.3)
      : lehenga.RentalPrice;
  const discount = appliedCoupon
    ? appliedCoupon.DiscountType === 'Percentage'
      ? Math.min(appliedCoupon.MaxDiscount, Math.round((baseRent * appliedCoupon.DiscountValue) / 100))
      : appliedCoupon.DiscountValue
    : 0;
  const totalPayable = Math.max(0, baseRent - discount + lehenga.SecurityDeposit);

  const handleCheckAvailability = () => {
    if (!startDate || !endDate || endDate < startDate) {
      showToast('Please select a valid rental date range.', 'error');
      return;
    }
    const conflict = lehenga.BookedDates?.some((d) => d >= startDate && d <= endDate);
    setAvailabilityChecked(true);
    setIsAvailable(!conflict);
    showToast(
      conflict
        ? 'Selected dates overlap an existing booking. Please pick different dates.'
        : `Great news! Size ${selectedSize} is available for your dates.`,
      conflict ? 'error' : 'success'
    );
  };

  const handleApplyCoupon = () => {
    const found = COUPONS_DATA.find(
      (c) => c.Code.toLowerCase() === couponInput.trim().toLowerCase() && c.Status === 'Active'
    );
    if (!found) {
      showToast('Invalid coupon code. Try RANIROYAL15 or BRIDE2000.', 'error');
      return;
    }
    if (baseRent < found.MinAmount) {
      showToast(`Minimum rental amount of ${formatCurrency(found.MinAmount)} required.`, 'error');
      return;
    }
    setAppliedCoupon(found);
    showToast(`Coupon ${found.Code} applied!`, 'success');
  };

  const handleConfirmBooking = () => {
    setBookingStep(3);
    showToast('Booking confirmed! Confirmation sent to your email.', 'success');
  };

  const wishlisted = isWishlisted(lehenga.LehengaId);

  return (
    <div className="bg-[#FFF8EF] min-h-screen py-8 sm:py-12">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/collections"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#4A001D] hover:text-[#A07219] mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Collections
        </Link>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="luxury-card rounded-3xl overflow-hidden aspect-[3/4] bg-[#FDF3E4]">
              <img
                src={lehenga.Images?.[activeImage]}
                alt={lehenga.Name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {lehenga.Images?.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`rounded-xl overflow-hidden aspect-square border-2 cursor-pointer transition-all ${
                    activeImage === i ? 'border-[#4A001D] ring-2 ring-[#D4A33B]/50' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Info & Booking */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#4A001D] text-[#E8C77B] border border-[#D4A33B]/50">
                  {lehenga.CategoryName}
                </span>
                <StatusBadge status={lehenga.AvailabilityStatus} />
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#4A001D] leading-tight">
                {lehenga.Name}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-[#5C444A]">
                <span className="font-medium text-[#24151A]">{lehenga.VendorName}</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D4A33B]" /> {lehenga.VendorCity}
                </span>
                <span className="flex items-center gap-1 font-semibold text-[#A07219]">
                  <Star className="w-3.5 h-3.5 fill-[#D4A33B] text-[#D4A33B]" /> {lehenga.Rating} ({lehenga.ReviewCount} reviews)
                </span>
              </div>
            </div>

            {/* Pricing Card */}
            <div className="luxury-card rounded-2xl p-5 bg-white">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-display text-3xl font-semibold text-[#4A001D]">
                  {formatCurrency(baseRent)}
                </span>
                <span className="text-sm text-[#5C444A]">for {duration} days rental</span>
                <span className="text-sm text-[#5C444A]/70 line-through ml-auto">
                  Retail {formatCurrency(lehenga.OriginalPrice)}
                </span>
              </div>
              <p className="mt-2 text-xs text-[#5C444A]">
                Refundable Security Deposit:{' '}
                <strong className="text-[#4A001D]">{formatCurrency(lehenga.SecurityDeposit)}</strong>{' '}
                (credited back within 48 hrs after inspection)
              </p>

              {/* Pricing by duration */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                {lehenga.RentalPricing?.map((tier) => (
                  <div
                    key={tier.DurationDays}
                    className="p-2.5 rounded-xl bg-[#FFF8EF] border border-[#E9D8C0] text-center"
                  >
                    <p className="text-[11px] font-medium text-[#5C444A]">{tier.DurationDays} Days</p>
                    <p className="text-sm font-semibold text-[#4A001D]">{formatCurrency(tier.Price)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#4A001D] mb-2.5">
                Select Size
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {lehenga.Sizes?.map((s) => (
                  <button
                    key={s.SizeCode}
                    onClick={() => setSelectedSize(s.SizeCode)}
                    className={`min-w-[58px] py-2.5 px-3 rounded-xl text-xs font-semibold border cursor-pointer transition-all ${
                      selectedSize === s.SizeCode
                        ? 'bg-[#4A001D] text-[#E8C77B] border-[#D4A33B] shadow-md'
                        : 'bg-white text-[#24151A] border-[#E9D8C0] hover:border-[#D4A33B]'
                    }`}
                  >
                    {s.SizeCode}
                  </button>
                ))}
              </div>
            </div>

            {/* Rental Dates & Availability */}
            <div className="luxury-card rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#4A001D]">
                <CalendarDays className="w-4 h-4 text-[#D4A33B]" />
                Select Rental Dates
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-[#5C444A] mb-1">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => {
                      setStartDate(e.target.value);
                      setAvailabilityChecked(false);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-[#E9D8C0] text-sm focus:outline-none focus:border-[#D4A33B]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[#5C444A] mb-1">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => {
                      setEndDate(e.target.value);
                      setAvailabilityChecked(false);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-[#E9D8C0] text-sm focus:outline-none focus:border-[#D4A33B]"
                  />
                </div>
              </div>

              {lehenga.BookedDates?.length > 0 && (
                <p className="text-[11px] text-[#5C444A]">
                  Reserved dates: <span className="text-rose-700 font-medium">{lehenga.BookedDates.slice(0, 4).join(', ')}</span>
                </p>
              )}

              {availabilityChecked && (
                <div
                  className={`p-3 rounded-xl text-xs font-medium flex items-center gap-2 ${
                    isAvailable
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {isAvailable
                    ? `Available! Size ${selectedSize} is ready for ${duration}-day booking.`
                    : 'Selected dates are already booked. Please choose another range.'}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  onClick={handleCheckAvailability}
                  className="btn-outline-royal flex-1 py-3 rounded-full text-xs font-semibold cursor-pointer"
                >
                  Check Availability
                </button>
                <button
                  onClick={() => {
                    if (!isAuthenticated) {
                      showToast('Please log in to complete your booking.', 'info');
                      navigate('/login');
                      return;
                    }
                    setBookingStep(1);
                    setBookingModalOpen(true);
                  }}
                  className="btn-royal flex-1 py-3 rounded-full text-xs font-semibold cursor-pointer"
                >
                  Book Now
                </button>
                <button
                  onClick={() => {
                    toggleWishlist(lehenga.LehengaId);
                    showToast(wishlisted ? 'Removed from wishlist.' : 'Added to wishlist!', 'success');
                  }}
                  className={`px-4 py-3 rounded-full border flex items-center justify-center cursor-pointer ${
                    wishlisted ? 'bg-[#4A001D] border-[#D4A33B] text-[#E8C77B]' : 'border-[#E9D8C0] bg-white text-[#4A001D]'
                  }`}
                  aria-label="Add to Wishlist"
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Specifications */}
            <div className="luxury-card rounded-2xl p-5 space-y-4">
              <h3 className="font-display text-lg font-semibold text-[#4A001D]">Craftsmanship &amp; Details</h3>
              <p className="text-sm text-[#5C444A] leading-relaxed">{lehenga.Description}</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 border-t border-[#E9D8C0]/70 text-xs">
                <div><span className="text-[#5C444A] block">Fabric</span><strong className="text-[#24151A]">{lehenga.FabricName}</strong></div>
                <div><span className="text-[#5C444A] block">Color</span><strong className="text-[#24151A]">{lehenga.ColorName}</strong></div>
                <div><span className="text-[#5C444A] block">Work Type</span><strong className="text-[#24151A]">{lehenga.WorkType}</strong></div>
              </div>
              <div className="grid sm:grid-cols-3 gap-3 pt-3 border-t border-[#E9D8C0]/70 text-[11px] text-[#5C444A]">
                <div className="flex items-start gap-2"><Truck className="w-4 h-4 text-[#D4A33B] shrink-0" /> Delivered 2 days before event</div>
                <div className="flex items-start gap-2"><Sparkles className="w-4 h-4 text-[#D4A33B] shrink-0" /> Free atelier dry-cleaning</div>
                <div className="flex items-start gap-2"><ShieldCheck className="w-4 h-4 text-[#D4A33B] shrink-0" /> Insured garment protection</div>
              </div>
              <p className="text-[11px] text-[#5C444A] bg-[#FFF8EF] p-3 rounded-xl border border-[#E9D8C0]">
                <strong className="text-[#4A001D]">Care Note:</strong> {lehenga.CleaningInstructions}
              </p>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <section className="mt-16 pt-12 border-t border-[#E9D8C0]">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#4A001D] mb-6">
            Customer Reviews
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {(reviews.length > 0 ? reviews : REVIEWS_DATA.slice(0, 2)).map((rev) => (
              <div key={rev.ReviewId} className="luxury-card rounded-2xl p-6">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-display text-base font-semibold text-[#4A001D]">{rev.CustomerName}</p>
                    <p className="text-[11px] text-[#5C444A]">{rev.City} • {rev.CreatedAt}</p>
                  </div>
                  <div className="flex text-[#D4A33B]">
                    {Array.from({ length: rev.Rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-[#24151A] leading-relaxed">{rev.Comment}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Booking Checkout Modal */}
      <ConfirmModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        title={bookingStep === 3 ? 'Booking Confirmed' : 'Complete Your Rental Booking'}
        maxWidth="max-w-xl"
      >
        {bookingStep === 1 && (
          <div className="space-y-5">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FFF8EF] border border-[#E9D8C0]">
              <img src={lehenga.Images?.[0]} alt="" className="w-16 h-20 object-cover rounded-lg" />
              <div className="text-xs space-y-0.5">
                <p className="font-display text-sm font-semibold text-[#4A001D]">{lehenga.Name}</p>
                <p className="text-[#5C444A]">Size: <strong>{selectedSize}</strong> • {duration} days</p>
                <p className="text-[#5C444A]">{startDate} to {endDate}</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A001D] mb-2">Delivery Address</label>
              <div className="space-y-2">
                {ADDRESSES_DATA.map((addr) => (
                  <label
                    key={addr.AddressId}
                    className={`block p-3 rounded-xl border cursor-pointer text-xs ${
                      selectedAddress === addr.AddressId
                        ? 'border-[#4A001D] bg-[#FFF8EF]'
                        : 'border-[#E9D8C0]'
                    }`}
                  >
                    <input
                      type="radio"
                      checked={selectedAddress === addr.AddressId}
                      onChange={() => setSelectedAddress(addr.AddressId)}
                      className="mr-2 accent-[#4A001D]"
                    />
                    <strong>{addr.Label}:</strong> {addr.Line1}, {addr.City}, {addr.State} - {addr.Pincode}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A001D] mb-1.5 flex items-center gap-1.5">
                <Ticket className="w-3.5 h-3.5 text-[#D4A33B]" /> Apply Coupon Code
              </label>
              <div className="flex gap-2">
                <input
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Try RANIROYAL15"
                  className="flex-1 px-3 py-2 rounded-xl border border-[#E9D8C0] text-sm uppercase focus:outline-none focus:border-[#D4A33B]"
                />
                <button onClick={handleApplyCoupon} className="btn-gold px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer">
                  Apply
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#FFF8EF] border border-[#E9D8C0] text-xs space-y-2">
              <div className="flex justify-between"><span>Rental Fee ({duration} days)</span><strong>{formatCurrency(baseRent)}</strong></div>
              <div className="flex justify-between"><span>Refundable Security Deposit</span><strong>{formatCurrency(lehenga.SecurityDeposit)}</strong></div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700"><span>Coupon Discount ({appliedCoupon.Code})</span><strong>−{formatCurrency(discount)}</strong></div>
              )}
              <div className="pt-2 border-t border-[#D4A33B]/40 flex justify-between text-sm font-semibold text-[#4A001D]">
                <span>Total Payable</span><span>{formatCurrency(totalPayable)}</span>
              </div>
            </div>

            <button onClick={() => setBookingStep(2)} className="btn-royal w-full py-3 rounded-full text-xs font-semibold cursor-pointer">
              Proceed to Payment
            </button>
          </div>
        )}

        {bookingStep === 2 && (
          <div className="space-y-5">
            <p className="text-sm text-[#5C444A]">Select your preferred payment method for <strong className="text-[#4A001D]">{formatCurrency(totalPayable)}</strong>:</p>
            <div className="space-y-2.5">
              {['UPI (GPay / PhonePe / Paytm)', 'Credit / Debit Card', 'Net Banking'].map((method) => (
                <label
                  key={method}
                  className={`flex items-center p-3.5 rounded-xl border cursor-pointer text-sm ${
                    paymentMethod === method ? 'border-[#4A001D] bg-[#FFF8EF] font-medium' : 'border-[#E9D8C0]'
                  }`}
                >
                  <input
                    type="radio"
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method)}
                    className="mr-3 accent-[#4A001D]"
                  />
                  {method}
                </label>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setBookingStep(1)} className="btn-outline-royal flex-1 py-3 rounded-full text-xs font-semibold cursor-pointer">
                Back
              </button>
              <button onClick={handleConfirmBooking} className="btn-royal flex-1 py-3 rounded-full text-xs font-semibold cursor-pointer">
                Pay &amp; Confirm Booking
              </button>
            </div>
          </div>
        )}

        {bookingStep === 3 && (
          <div className="text-center py-4 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 border-2 border-emerald-300 flex items-center justify-center text-emerald-700">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h4 className="font-display text-2xl font-semibold text-[#4A001D]">
              Your Royal Booking Is Confirmed!
            </h4>
            <p className="text-sm text-[#5C444A]">
              Booking Ref: <strong className="text-[#4A001D]">RANI-2027-5018</strong><br />
              We have sent full delivery details &amp; invoice to your email.
            </p>
            <button
              onClick={() => {
                setBookingModalOpen(false);
                navigate('/customer/bookings');
              }}
              className="btn-royal px-7 py-3 rounded-full text-xs font-semibold cursor-pointer"
            >
              Track My Booking
            </button>
          </div>
        )}
      </ConfirmModal>
    </div>
  );
};

export default LehengaDetailsPage;
