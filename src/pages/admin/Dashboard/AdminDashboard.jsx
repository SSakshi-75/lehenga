import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Store,
  UserCheck,
  Sparkles,
  ShoppingBag,
  IndianRupee,
  Percent,
  RefreshCcw,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import StatCard from '../../../components/common/StatCard';
import StatusBadge from '../../../components/common/StatusBadge';
import {
  ANALYTICS_MONTHLY,
  ANALYTICS_CATEGORIES,
  VENDORS_DATA,
  BOOKINGS_DATA,
} from '../../../data/mockData';
import { formatCurrency } from '../../../utils/formatters';

const AdminDashboard = () => {
  const pendingVendors = VENDORS_DATA.filter((v) => v.ApprovalStatus === 'Pending');

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#4A001D]">
            Platform Executive Overview
          </h2>
          <p className="text-xs text-[#5C444A] mt-1">
            Real-time marketplace metrics • Microsoft SQL Server Ready Architecture
          </p>
        </div>
        <Link
          to="/admin/vendor-approvals"
          className="btn-royal px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2"
        >
          <UserCheck className="w-4 h-4" /> Review Pending Vendors ({pendingVendors.length})
        </Link>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Customers" value="1,284" icon={Users} trend="+14%" subtitle="this month" />
        <StatCard title="Approved Vendors" value="38" icon={Store} accent="gold" subtitle="2 pending approval" />
        <StatCard title="Total Lehengas" value="246" icon={Sparkles} subtitle="4 pending review" />
        <StatCard title="Total Bookings" value="647" icon={ShoppingBag} accent="gold" trend="+21%" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Revenue" value={formatCurrency(7590000)} icon={IndianRupee} trend="+24%" />
        <StatCard title="Total Commissions" value={formatCurrency(1138500)} icon={Percent} accent="gold" />
        <StatCard title="Active Rentals" value="42" icon={ShoppingBag} />
        <StatCard title="Pending Refunds" value="4" icon={RefreshCcw} accent="gold" />
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 luxury-card rounded-2xl p-6">
          <h3 className="font-display text-lg font-semibold text-[#4A001D] mb-4">
            Revenue &amp; Commission Overview
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYTICS_MONTHLY}>
                <defs>
                  <linearGradient id="adminRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4A001D" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#4A001D" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9D8C0" />
                <XAxis dataKey="month" stroke="#5C444A" fontSize={12} />
                <YAxis stroke="#5C444A" fontSize={12} tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
                <Tooltip formatter={(val) => formatCurrency(val)} />
                <Area type="monotone" dataKey="revenue" stroke="#4A001D" strokeWidth={2.5} fill="url(#adminRev)" name="Revenue" />
                <Area type="monotone" dataKey="commission" stroke="#D4A33B" strokeWidth={2} fill="transparent" name="Commission" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 luxury-card rounded-2xl p-6">
          <h3 className="font-display text-lg font-semibold text-[#4A001D] mb-4">
            Rental Category Distribution
          </h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={ANALYTICS_CATEGORIES} dataKey="value" nameKey="name" innerRadius={50} outerRadius={85} paddingAngle={3}>
                  {ANALYTICS_CATEGORIES.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `${v}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2 text-xs">
            {ANALYTICS_CATEGORIES.map((c) => (
              <div key={c.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                <span className="text-[#24151A]">{c.name}</span>
                <strong className="ml-auto text-[#4A001D]">{c.value}%</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly Bookings + Recent Bookings */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 luxury-card rounded-2xl p-6">
          <h3 className="font-display text-lg font-semibold text-[#4A001D] mb-4">Monthly Bookings Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ANALYTICS_MONTHLY}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9D8C0" />
                <XAxis dataKey="month" stroke="#5C444A" fontSize={12} />
                <YAxis stroke="#5C444A" fontSize={12} />
                <Tooltip />
                <Bar dataKey="bookings" fill="#D4A33B" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 luxury-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-semibold text-[#4A001D]">Latest Orders</h3>
            <Link to="/admin/bookings" className="text-xs font-semibold text-[#A07219] hover:text-[#4A001D]">
              View All →
            </Link>
          </div>
          <div className="space-y-3">
            {BOOKINGS_DATA.map((b) => (
              <div key={b.BookingId} className="p-3 rounded-xl bg-[#FFF8EF] border border-[#E9D8C0] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#4A001D] truncate">{b.BookingNumber} — {b.CustomerName}</p>
                  <p className="text-[11px] text-[#5C444A] truncate">{b.VendorName}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-semibold text-[#24151A]">{formatCurrency(b.TotalAmount)}</p>
                  <StatusBadge status={b.BookingStatus} className="mt-0.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
