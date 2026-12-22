import React from 'react';
import { Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Store,
  Sparkles,
  PlusCircle,
  Boxes,
  CalendarDays,
  ShoppingBag,
  Undo2,
  ClipboardCheck,
  AlertTriangle,
  Landmark,
  Wallet,
  Banknote,
  Star,
} from 'lucide-react';
import DashboardShell from '../components/layout/DashboardShell';

const navItems = [
  { label: 'Dashboard', to: '/vendor/dashboard', icon: LayoutDashboard },
  { label: 'Boutique Profile', to: '/vendor/profile', icon: Store },
  { label: 'Lehenga Management', to: '/vendor/lehengas', icon: Sparkles },
  { label: 'Add New Lehenga', to: '/vendor/lehengas/add', icon: PlusCircle },
  { label: 'Categories', to: '/vendor/categories', icon: Boxes },
  { label: 'Inventory & Calendar', to: '/vendor/inventory', icon: CalendarDays },
  { label: 'Bookings', to: '/vendor/bookings', icon: ShoppingBag },
  { label: 'Return Requests', to: '/vendor/returns', icon: Undo2 },
  { label: 'Return Inspections', to: '/vendor/inspections', icon: ClipboardCheck },
  { label: 'Damage Reports', to: '/vendor/damage-reports', icon: AlertTriangle },
  { label: 'Bank Accounts', to: '/vendor/bank-accounts', icon: Landmark },
  { label: 'Earnings & Commission', to: '/vendor/earnings', icon: Wallet },
  { label: 'Payout History', to: '/vendor/payouts', icon: Banknote },
  { label: 'Customer Reviews', to: '/vendor/reviews', icon: Star },
];

const VendorLayout = () => (
  <DashboardShell title="Boutique Partner Studio" roleLabel="Vendor Panel" navItems={navItems}>
    <Outlet />
  </DashboardShell>
);

export default VendorLayout;
