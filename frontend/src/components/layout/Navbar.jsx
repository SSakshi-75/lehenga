import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  User,
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  ChevronDown,
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/collections' },
  { label: 'Bridal', to: '/collections?category=Bridal' },
  { label: 'Party Wear', to: '/collections?category=Party%20Wear' },
  { label: 'Reception', to: '/collections?category=Reception' },
  { label: 'Engagement', to: '/collections?category=Engagement' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const Navbar = () => {
  const { user, isAuthenticated, logout, getDashboardPath } = useAuth();
  const { count: wishlistCount } = useWishlist();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/collections?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D4A33B]/35 shadow-sm">
      {/* Top Announcement Bar */}
      <div className="bg-[#4A001D] text-[#E8C77B] text-[11px] sm:text-xs py-1.5 px-4 text-center tracking-wide">
        Complimentary dry-cleaning &amp; insured doorstep delivery across India &nbsp;•&nbsp; Use code{' '}
        <span className="font-semibold text-white">RANIROYAL15</span> for 15% off
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24 gap-4">
          {/* Exact RANI Brand Logo */}
          <Link to="/" className="shrink-0 flex items-center" onClick={() => setMobileOpen(false)}>
            <BrandLogo size="md" className="h-[72px] sm:h-[82px]" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-5">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                className="text-[13px] font-medium text-[#24151A] hover:text-[#4A001D] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#D4A33B] hover:after:w-full after:transition-all whitespace-nowrap"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#4A001D] hover:bg-[#FFF8EF] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <Link
              to={isAuthenticated && user?.role === 'Customer' ? '/customer/wishlist' : '/collections'}
              aria-label="Wishlist"
              className="relative w-9 h-9 rounded-full flex items-center justify-center text-[#4A001D] hover:bg-[#FFF8EF] transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#4A001D] text-[#E8C77B] text-[10px] font-semibold flex items-center justify-center border border-[#D4A33B]">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen((v) => !v)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full bg-[#FFF8EF] border border-[#D4A33B]/60 hover:border-[#4A001D] transition-colors cursor-pointer"
                >
                  <div className="w-7 h-7 rounded-full bg-[#4A001D] text-[#E8C77B] text-xs font-semibold flex items-center justify-center">
                    {user?.fullName?.[0] || 'U'}
                  </div>
                  <span className="hidden sm:inline text-xs font-medium text-[#24151A] max-w-[100px] truncate">
                    {user?.fullName?.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#4A001D]" />
                </button>
                {profileOpen && (
                  <div
                    className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-[#D4A33B]/40 shadow-xl py-2 z-50"
                    onMouseLeave={() => setProfileOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-[#E9D8C0]/70">
                      <p className="text-sm font-semibold text-[#4A001D] truncate">{user?.fullName}</p>
                      <p className="text-[11px] text-[#5C444A]">{user?.role} Account</p>
                    </div>
                    <Link
                      to={getDashboardPath()}
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#24151A] hover:bg-[#FFF8EF] hover:text-[#4A001D]"
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#D4A33B]" />
                      My Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setProfileOpen(false);
                        navigate('/');
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-rose-700 hover:bg-rose-50 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-full text-xs font-semibold text-[#4A001D] border border-[#4A001D]/40 hover:border-[#4A001D] transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn-royal px-4 py-2 rounded-full text-xs font-semibold"
                >
                  Register
                </Link>
              </div>
            )}

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="xl:hidden w-9 h-9 rounded-full flex items-center justify-center text-[#4A001D] hover:bg-[#FFF8EF] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Inline Search Drawer */}
        {searchOpen && (
          <form onSubmit={handleSearch} className="pb-4 pt-1 flex items-center gap-2">
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bridal lehengas, zardozi, velvet, ivory..."
              className="flex-1 px-4 py-2.5 rounded-full bg-[#FFF8EF] border border-[#D4A33B]/60 text-sm focus:outline-none focus:border-[#4A001D]"
            />
            <button type="submit" className="btn-royal px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer">
              Search
            </button>
          </form>
        )}
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#E9D8C0] bg-white px-5 py-4 space-y-1 shadow-lg">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-[#24151A] hover:text-[#4A001D] border-b border-[#E9D8C0]/40 last:border-0"
            >
              {item.label}
            </Link>
          ))}
          {!isAuthenticated && (
            <div className="pt-3 flex items-center gap-2">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center py-2.5 rounded-full text-xs font-semibold border border-[#4A001D] text-[#4A001D]"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center btn-royal py-2.5 rounded-full text-xs font-semibold"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
