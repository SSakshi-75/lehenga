import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, Eye } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';

const LehengaCard = ({ lehenga }) => {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const wishlisted = isWishlisted(lehenga.LehengaId);

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(lehenga.LehengaId);
    showToast(
      wishlisted ? 'Removed from your wishlist.' : `Saved "${lehenga.Name}" to wishlist.`,
      wishlisted ? 'info' : 'success'
    );
  };

  return (
    <div className="luxury-card rounded-2xl overflow-hidden flex flex-col group">
      <div className="relative aspect-[3/4] overflow-hidden bg-[#FDF3E4]">
        <Link to={`/lehenga/${lehenga.LehengaId}`} className="block w-full h-full">
          <img
            src={lehenga.Images?.[0]}
            alt={lehenga.Name}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#4A001D]/90 text-[#E8C77B] border border-[#D4A33B]/50 backdrop-blur-sm">
            {lehenga.CategoryName}
          </span>
          {lehenga.IsNewArrival && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#D4A33B] text-[#24151A]">
              New Arrival
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center border backdrop-blur-md transition-all cursor-pointer ${
            wishlisted
              ? 'bg-[#4A001D] border-[#D4A33B] text-[#E8C77B]'
              : 'bg-white/85 border-[#D4A33B]/40 text-[#4A001D] hover:bg-[#4A001D] hover:text-[#E8C77B]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Hover Quick View */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <Link
            to={`/lehenga/${lehenga.LehengaId}`}
            className="w-full py-2.5 rounded-xl bg-[#4A001D]/95 text-[#FFF8EF] border border-[#D4A33B]/70 text-xs font-medium flex items-center justify-center gap-2 hover:bg-[#650020]"
          >
            <Eye className="w-3.5 h-3.5" />
            View Details
          </Link>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#5C444A] mb-1">
          <span className="truncate font-medium">{lehenga.VendorName}</span>
          <span className="inline-flex items-center gap-1 text-[#A07219] font-semibold shrink-0">
            <Star className="w-3 h-3 fill-[#D4A33B] text-[#D4A33B]" />
            {lehenga.Rating}
          </span>
        </div>

        <Link
          to={`/lehenga/${lehenga.LehengaId}`}
          className="font-display text-base font-semibold text-[#24151A] hover:text-[#4A001D] transition-colors line-clamp-1"
        >
          {lehenga.Name}
        </Link>

        {/* Pricing */}
        <div className="mt-2.5 flex items-baseline gap-2">
          <span className="text-lg font-semibold text-[#4A001D]">
            {formatCurrency(lehenga.RentalPrice)}
          </span>
          <span className="text-xs text-[#5C444A]">/ 3 days</span>
          <span className="text-xs text-[#5C444A]/65 line-through ml-auto">
            {formatCurrency(lehenga.OriginalPrice)}
          </span>
        </div>

        <p className="text-[11px] text-[#5C444A] mt-1">
          Security Deposit: <span className="font-medium text-[#24151A]">{formatCurrency(lehenga.SecurityDeposit)}</span> (Refundable)
        </p>

        {/* Sizes */}
        <div className="mt-3 pt-3 border-t border-[#E9D8C0]/70 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 flex-wrap">
            {lehenga.Sizes?.slice(0, 4).map((sz) => (
              <span
                key={sz.SizeCode}
                className="px-1.5 py-0.5 text-[10px] font-medium rounded bg-[#FFF8EF] border border-[#E9D8C0] text-[#4A001D]"
              >
                {sz.SizeCode}
              </span>
            ))}
          </div>
          <Link
            to={`/lehenga/${lehenga.LehengaId}`}
            className="text-xs font-semibold text-[#4A001D] hover:text-[#A07219] transition-colors whitespace-nowrap"
          >
            Rent Now →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LehengaCard;
