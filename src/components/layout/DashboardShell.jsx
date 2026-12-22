import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, Bell, ExternalLink } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useAuth } from '../../context/AuthContext';

const DashboardShell = ({ title, roleLabel, navItems, children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#4A001D] text-[#FFF8EF]">
      {/* Brand header */}
      <div className="p-5 border-b border-[#D4A33B]/30 flex flex-col items-center text-center">
        <Link to="/" className="mb-2">
          <BrandLogo size="sm" roundedBg />
        </Link>
        <span className="mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-widest bg-[#650020] text-[#E8C77B] border border-[#D4A33B]/40">
          {roleLabel}
        </span>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                  isActive
                    ? 'bg-[#D4A33B] text-[#24151A] shadow-sm font-semibold'
                    : 'text-[#FFF8EF]/85 hover:bg-[#650020] hover:text-[#E8C77B]'
                }`
              }
            >
              {Icon && <Icon className="w-4 h-4 shrink-0" />}
              <span className="truncate">{item.label}</span>
              {item.badge && (
                <span className="ml-auto px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-rose-500 text-white">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-3 border-t border-[#D4A33B]/25 space-y-1">
        <Link
          to="/"
          className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs text-[#E8C77B] hover:bg-[#650020] transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          Back to Storefront
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs text-rose-200 hover:bg-rose-900/50 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#FFF8EF]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen border-r border-[#D4A33B]/35 shadow-lg">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 h-full shadow-2xl relative z-10">
            <SidebarContent />
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute top-3 right-3 p-1.5 rounded-lg bg-[#650020] text-[#E8C77B]"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 bg-black/50" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-[#E9D8C0] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-[#E9D8C0] text-[#4A001D] cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-display text-lg sm:text-xl font-semibold text-[#4A001D] truncate">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              aria-label="Notifications"
              className="relative w-9 h-9 rounded-full bg-[#FFF8EF] border border-[#E9D8C0] flex items-center justify-center text-[#4A001D] hover:border-[#D4A33B] cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-1.5 right-2" />
            </button>
            <div className="flex items-center gap-2.5 pl-2">
              <div className="w-9 h-9 rounded-full bg-[#4A001D] border border-[#D4A33B] text-[#E8C77B] text-xs font-semibold flex items-center justify-center">
                {user?.fullName?.[0] || 'R'}
              </div>
              <div className="hidden sm:block leading-tight">
                <p className="text-xs font-semibold text-[#24151A]">{user?.fullName || 'Guest'}</p>
                <p className="text-[11px] text-[#5C444A]">{user?.email || roleLabel}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardShell;
