import React from 'react';
import { Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  MapPin,
  ShoppingBag,
  Heart,
  CreditCard,
  ShieldCheck,
  RefreshCcw,
  Bell,
  Star,
} from 'lucide-react';
import DashboardShell from '../components/layout/DashboardShell';

const navItems = [
  { label: 'Dashboard', to: '/customer/dashboard', icon: LayoutDashboard },
  { label: 'My Profile', to: '/customer/profile', icon: User },
  { label: 'My Addresses', to: '/customer/addresses', icon: MapPin },
  { label: 'My Bookings', to: '/customer/bookings', icon: ShoppingBag },
  { label: 'Wishlist', to: '/customer/wishlist', icon: Heart },
  { label: 'Payments', to: '/customer/payments', icon: CreditCard },
  { label: 'Security Deposits', to: '/customer/security-deposits', icon: ShieldCheck },
  { label: 'Refund History', to: '/customer/refunds', icon: RefreshCcw },
  { label: 'Notifications', to: '/customer/notifications', icon: Bell, badge: '2' },
  { label: 'My Reviews', to: '/customer/reviews', icon: Star },
];

const CustomerLayout = () => (
  <DashboardShell title="Customer Suite" roleLabel="Customer Panel" navItems={navItems}>
    <Outlet />
  </DashboardShell>
);

export default CustomerLayout;
