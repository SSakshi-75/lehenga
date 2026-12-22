// Formatting & helper utilities for RANI Platform

export const formatCurrency = (amount) => {
  const num = Number(amount || 0);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
};

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const daysBetween = (startStr, endStr) => {
  if (!startStr || !endStr) return 0;
  const start = new Date(startStr);
  const end = new Date(endStr);
  const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  return diff >= 0 ? diff + 1 : 0;
};

export const getStatusBadgeStyle = (status) => {
  const s = String(status || '').toLowerCase();
  const map = {
    approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    paid: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    refunded: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    confirmed: 'bg-[#FFF8EF] text-[#4A001D] border-[#D4A33B]/50',
    accepted: 'bg-[#FFF8EF] text-[#4A001D] border-[#D4A33B]/50',
    'active rental': 'bg-[#4A001D] text-[#E8C77B] border-[#D4A33B]',
    pending: 'bg-amber-50 text-amber-800 border-amber-200',
    'pending approval': 'bg-amber-50 text-amber-800 border-amber-200',
    preparing: 'bg-amber-50 text-amber-800 border-amber-200',
    processing: 'bg-amber-50 text-amber-800 border-amber-200',
    'return requested': 'bg-orange-50 text-orange-800 border-orange-200',
    dispatched: 'bg-sky-50 text-sky-800 border-sky-200',
    rejected: 'bg-rose-50 text-rose-700 border-rose-200',
    cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
    suspended: 'bg-rose-50 text-rose-700 border-rose-200',
    damaged: 'bg-rose-50 text-rose-700 border-rose-200',
    failed: 'bg-rose-50 text-rose-700 border-rose-200',
    inactive: 'bg-stone-100 text-stone-600 border-stone-200',
    draft: 'bg-stone-100 text-stone-600 border-stone-200',
  };
  return map[s] || 'bg-[#FFF8EF] text-[#5C444A] border-[#E9D8C0]';
};

export const BOOKING_STATUS_STEPS = [
  'Pending',
  'Accepted',
  'Confirmed',
  'Preparing',
  'Dispatched',
  'Delivered',
  'Active Rental',
  'Return Requested',
  'Completed',
];

export const ROLES = {
  ADMIN: 'Admin',
  VENDOR: 'Vendor',
  CUSTOMER: 'Customer',
};

export const cn = (...classes) => classes.filter(Boolean).join(' ');
