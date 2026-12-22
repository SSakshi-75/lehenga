import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, CheckCircle2, Clock, ShoppingBag, CalendarCheck, Wallet, Banknote, PlusCircle } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import StatCard from '../../../components/common/StatCard';
import StatusBadge from '../../../components/common/StatusBadge';
import { LEHENGAS_DATA, BOOKINGS_DATA, ANALYTICS_MONTHLY } from '../../../data/mockData';
import { formatCurrency, formatDate } from '../../../utils/formatters';

const VendorDashboard = () => {
  const vendorLehengas = LEHENGAS_DATA.filter((l) => l.VendorId === 101 || l.VendorId === 102);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#4A001D]">
            Maharani Heritage Couture
          </h2>
          <p className="text-xs text-[#5C444A] mt-1">
            Boutique Overview • Jaipur, Rajasthan • GST Verified Partner
          </p>
        </div>
        <Link
          to="/vendor/lehengas/add"
          className="btn-royal px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2"
        >
          <PlusCircle className="w-4 h-4" /> Add New Lehenga
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Lehengas" value={vendorLehengas.length + 18} icon={Sparkles} />
        <StatCard title="Active Lehengas" value="22" icon={CheckCircle2} accent="gold" />
        <StatCard title="Pending Approval" value="2" icon={Clock} />
        <StatCard title="Total Bookings" value="142" icon={ShoppingBag} accent="gold" trend="+18%" subtitle="vs last month" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Active Rentals" value="8" icon={CalendarCheck} />
        <StatCard title="Total Earnings" value={formatCurrency(486500)} icon={Wallet} accent="gold" trend="+24%" />
        <StatCard title="Pending Payouts" value={formatCurrency(32400)} icon={Banknote} />
      </div>

      {/* Earnings Chart */}
      <div className="luxury-card rounded-2xl p-6">
        <h3 className="font-display text-lg font-semibold text-[#4A001D] mb-4">Monthly Rental Revenue</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ANALYTICS_MONTHLY}>
              <defs>
                <linearGradient id="vendorGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4A33B" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="#D4A33B" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E9D8C0" />
              <XAxis dataKey="month" stroke="#5C444A" fontSize={12} />
              <YAxis stroke="#5C444A" fontSize={12} tickFormatter={(v) => `₹${v / 100000}L`} />
              <Tooltip formatter={(val) => formatCurrency(val)} />
              <Area type="monotone" dataKey="revenue" stroke="#4A001D" strokeWidth={2.5} fill="url(#vendorGold)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="luxury-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg font-semibold text-[#4A001D]">Recent Boutique Bookings</h3>
          <Link to="/vendor/bookings" className="text-xs font-semibold text-[#A07219] hover:text-[#4A001D]">
            Manage All →
          </Link>
        </div>
        <div className="space-y-3">
          {BOOKINGS_DATA.slice(0, 3).map((b) => (
            <div key={b.BookingId} className="flex flex-wrap items-center gap-4 p-3.5 rounded-xl bg-[#FFF8EF] border border-[#E9D8C0]">
              <img src={b.LehengaImage} alt="" className="w-11 h-14 rounded-lg object-cover" />
              <div className="flex-1 min-w-[180px]">
                <p className="text-sm font-semibold text-[#4A001D]">{b.LehengaName}</p>
                <p className="text-xs text-[#5C444A]">{b.BookingNumber} • {b.CustomerName} • {formatDate(b.RentalStartDate)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-[#4A001D]">{formatCurrency(b.RentalAmount)}</p>
                <StatusBadge status={b.BookingStatus} className="mt-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
