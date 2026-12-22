import React from 'react';
import { Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Store,
  UserCheck,
  Sparkles,
  Tags,
  ShoppingBag,
  CreditCard,
  RefreshCcw,
  Undo2,
  Percent,
  Banknote,
  Ticket,
  Star,
  BarChart3,
  ShieldAlert,
  Settings,
} from 'lucide-react';
import DashboardShell from '../components/layout/DashboardShell';

const navItems = [
  { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'User Management', to: '/admin/users', icon: Users },
  { label: 'Vendor Management', to: '/admin/vendors', icon: Store },
  { label: 'Vendor Approvals', to: '/admin/vendor-approvals', icon: UserCheck, badge: '2' },
  { label: 'Lehenga Management', to: '/admin/lehengas', icon: Sparkles },
  { label: 'Catalog Masters', to: '/admin/categories', icon: Tags },
  { label: 'Booking Management', to: '/admin/bookings', icon: ShoppingBag },
  { label: 'Payment Management', to: '/admin/payments', icon: CreditCard },
  { label: 'Refunds & Deposits', to: '/admin/refunds', icon: RefreshCcw },
  { label: 'Returns & Damage', to: '/admin/returns', icon: Undo2 },
  { label: 'Commissions', to: '/admin/commissions', icon: Percent },
  { label: 'Vendor Payouts', to: '/admin/payouts', icon: Banknote },
  { label: 'Coupon Management', to: '/admin/coupons', icon: Ticket },
  { label: 'Reviews Management', to: '/admin/reviews', icon: Star },
  { label: 'Reports & Analytics', to: '/admin/reports', icon: BarChart3 },
  { label: 'Audit Logs', to: '/admin/audit-logs', icon: ShieldAlert },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
];

const AdminLayout = () => (
  <DashboardShell title="RANI Governance Suite" roleLabel="Admin Panel" navItems={navItems}>
    <Outlet />
  </DashboardShell>
);

export default AdminLayout;
