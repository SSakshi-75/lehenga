import React, { useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import FormField from '../../components/forms/FormField';
import {
  USERS_DATA,
  VENDORS_DATA,
  CATEGORIES_DATA,
  SIZES_DATA,
  COLORS_DATA,
  FABRICS_DATA,
  BOOKINGS_DATA,
  PAYMENTS_DATA,
  REFUNDS_DATA,
  RETURNS_DATA,
  DAMAGE_REPORTS_DATA,
  COMMISSIONS_DATA,
  PAYOUTS_DATA,
  REVIEWS_DATA,
  AUDIT_LOGS_DATA,
  ANALYTICS_MONTHLY,
} from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';

export const AdminUsersPage = () => {
  const { showToast } = useToast();
  const [users, setUsers] = useState(USERS_DATA);
  const toggleActive = (id) => {
    setUsers((prev) => prev.map((u) => (u.UserId === id ? { ...u, IsActive: !u.IsActive } : u)));
    showToast('User account status updated.', 'info');
  };
  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-semibold text-[#4A001D]">User Management</h2>
      <DataTable
        data={users}
        filterKey="Role"
        filterOptions={['Admin', 'Vendor', 'Customer']}
        columns={[
          { header: 'Name', accessor: 'FullName', render: (r) => <strong className="text-[#4A001D]">{r.FullName}</strong> },
          { header: 'Email', accessor: 'Email' },
          { header: 'Mobile', accessor: 'Mobile' },
          { header: 'Role', accessor: 'Role' },
          { header: 'Status', accessor: 'IsActive', render: (r) => <StatusBadge status={r.IsActive ? 'Active' : 'Inactive'} /> },
          {
            header: 'Action',
            sortable: false,
            render: (r) => (
              <button onClick={() => toggleActive(r.UserId)} className="text-xs font-semibold text-[#4A001D] hover:text-[#A07219] cursor-pointer">
                {r.IsActive ? 'Deactivate' : 'Activate'}
              </button>
            ),
          },
        ]}
      />
    </div>
  );
};

export const AdminVendorsPage = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Vendor Management</h2>
    <DataTable
      data={VENDORS_DATA}
      filterKey="ApprovalStatus"
      filterOptions={['Approved', 'Pending', 'Rejected', 'Suspended']}
      columns={[
        { header: 'Boutique', accessor: 'BusinessName', render: (r) => <strong className="text-[#4A001D]">{r.BusinessName}</strong> },
        { header: 'Owner', accessor: 'OwnerName' },
        { header: 'City', accessor: 'City' },
        { header: 'Lehengas', accessor: 'TotalLehengas' },
        { header: 'Orders', accessor: 'TotalOrders' },
        { header: 'Status', accessor: 'ApprovalStatus', render: (r) => <StatusBadge status={r.ApprovalStatus} /> },
      ]}
    />
  </div>
);

export const AdminCatalogMastersPage = () => (
  <div className="space-y-8">
    <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Catalog Masters (Categories, Sizes, Colors &amp; Fabrics)</h2>
    <div className="grid md:grid-cols-2 gap-6">
      <div className="luxury-card rounded-2xl p-6 space-y-3">
        <h3 className="font-display text-lg font-semibold text-[#4A001D]">Categories</h3>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES_DATA.map((c) => (
            <span key={c.CategoryId} className="px-3 py-1.5 rounded-full bg-[#FFF8EF] border border-[#D4A33B]/50 text-xs font-medium text-[#4A001D]">
              {c.CategoryName} ({c.LehengaCount})
            </span>
          ))}
        </div>
      </div>
      <div className="luxury-card rounded-2xl p-6 space-y-3">
        <h3 className="font-display text-lg font-semibold text-[#4A001D]">Sizes</h3>
        <div className="flex flex-wrap gap-2">
          {SIZES_DATA.map((s) => (
            <span key={s.SizeId} className="px-3 py-1.5 rounded-lg bg-[#FFF8EF] border border-[#E9D8C0] text-xs font-semibold text-[#4A001D]">
              {s.SizeCode} ({s.Bust})
            </span>
          ))}
        </div>
      </div>
      <div className="luxury-card rounded-2xl p-6 space-y-3">
        <h3 className="font-display text-lg font-semibold text-[#4A001D]">Colors</h3>
        <div className="flex flex-wrap gap-2.5">
          {COLORS_DATA.map((c) => (
            <span key={c.ColorId} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E9D8C0] text-xs">
              <span className="w-3.5 h-3.5 rounded-full border border-black/10" style={{ backgroundColor: c.HexCode }} />
              {c.ColorName}
            </span>
          ))}
        </div>
      </div>
      <div className="luxury-card rounded-2xl p-6 space-y-3">
        <h3 className="font-display text-lg font-semibold text-[#4A001D]">Fabrics</h3>
        <div className="flex flex-wrap gap-2">
          {FABRICS_DATA.map((f) => (
            <span key={f.FabricId} className="px-3 py-1.5 rounded-full bg-[#FFF8EF] border border-[#E9D8C0] text-xs text-[#24151A]">
              {f.FabricName}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export const AdminBookingsPage = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Booking Management</h2>
    <DataTable
      data={BOOKINGS_DATA}
      filterKey="BookingStatus"
      filterOptions={['Confirmed', 'Active Rental', 'Return Requested', 'Completed']}
      columns={[
        { header: 'Booking #', accessor: 'BookingNumber', render: (r) => <strong className="text-[#4A001D]">{r.BookingNumber}</strong> },
        { header: 'Customer', accessor: 'CustomerName' },
        { header: 'Vendor', accessor: 'VendorName' },
        { header: 'Start', accessor: 'RentalStartDate', render: (r) => formatDate(r.RentalStartDate) },
        { header: 'End', accessor: 'RentalEndDate', render: (r) => formatDate(r.RentalEndDate) },
        { header: 'Rent', accessor: 'RentalAmount', render: (r) => formatCurrency(r.RentalAmount) },
        { header: 'Deposit', accessor: 'SecurityDeposit', render: (r) => formatCurrency(r.SecurityDeposit) },
        { header: 'Total', accessor: 'TotalAmount', render: (r) => <strong>{formatCurrency(r.TotalAmount)}</strong> },
        { header: 'Status', accessor: 'BookingStatus', render: (r) => <StatusBadge status={r.BookingStatus} /> },
      ]}
    />
  </div>
);

export const AdminPaymentsPage = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Payment Management</h2>
    <DataTable
      data={PAYMENTS_DATA}
      columns={[
        { header: 'Booking #', accessor: 'BookingNumber', render: (r) => <strong className="text-[#4A001D]">{r.BookingNumber}</strong> },
        { header: 'Customer', accessor: 'CustomerName' },
        { header: 'Method', accessor: 'Method' },
        { header: 'Reference', accessor: 'TransactionRef' },
        { header: 'Amount', accessor: 'Amount', render: (r) => <strong>{formatCurrency(r.Amount)}</strong> },
        { header: 'Status', accessor: 'Status', render: (r) => <StatusBadge status={r.Status} /> },
      ]}
    />
  </div>
);

export const AdminRefundsPage = () => {
  const { showToast } = useToast();
  const [refunds, setRefunds] = useState(REFUNDS_DATA);
  const approveRefund = (id) => {
    setRefunds((prev) => prev.map((r) => (r.RefundId === id ? { ...r, Status: 'Refunded' } : r)));
    showToast('Security deposit refund released!', 'success');
  };
  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Security Deposits &amp; Refund Management</h2>
      <DataTable
        data={refunds}
        columns={[
          { header: 'Booking #', accessor: 'BookingNumber', render: (r) => <strong className="text-[#4A001D]">{r.BookingNumber}</strong> },
          { header: 'Customer', accessor: 'CustomerName' },
          { header: 'Deposit', accessor: 'DepositAmount', render: (r) => formatCurrency(r.DepositAmount) },
          { header: 'Deduction', accessor: 'DamageDeduction', render: (r) => formatCurrency(r.DamageDeduction) },
          { header: 'Refund Amount', accessor: 'RefundAmount', render: (r) => <strong>{formatCurrency(r.RefundAmount)}</strong> },
          { header: 'Status', accessor: 'Status', render: (r) => <StatusBadge status={r.Status} /> },
          {
            header: 'Action',
            sortable: false,
            render: (r) =>
              r.Status !== 'Refunded' ? (
                <button onClick={() => approveRefund(r.RefundId)} className="btn-royal px-3 py-1 rounded-lg text-[11px] font-semibold cursor-pointer">
                  Release Refund
                </button>
              ) : (
                <span className="text-xs text-emerald-700 font-medium">Settled</span>
              ),
          },
        ]}
      />
    </div>
  );
};

export const AdminReturnsDamagePage = () => (
  <div className="space-y-8">
    <div className="space-y-4">
      <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Return Management</h2>
      <DataTable
        data={RETURNS_DATA}
        columns={[
          { header: 'Booking #', accessor: 'BookingNumber', render: (r) => <strong className="text-[#4A001D]">{r.BookingNumber}</strong> },
          { header: 'Customer', accessor: 'CustomerName' },
          { header: 'Lehenga', accessor: 'LehengaName' },
          { header: 'Pickup', accessor: 'PickupDate', render: (r) => formatDate(r.PickupDate) },
          { header: 'Inspection', accessor: 'InspectionStatus', render: (r) => <StatusBadge status={r.InspectionStatus} /> },
        ]}
      />
    </div>
    <div className="space-y-4">
      <h3 className="font-display text-xl font-semibold text-[#4A001D]">Damage Reports</h3>
      <DataTable
        data={DAMAGE_REPORTS_DATA}
        columns={[
          { header: 'Booking #', accessor: 'BookingNumber' },
          { header: 'Issue', accessor: 'Issue' },
          { header: 'Severity', accessor: 'Severity' },
          { header: 'Charge', accessor: 'ChargeAmount', render: (r) => formatCurrency(r.ChargeAmount) },
          { header: 'Status', accessor: 'Status', render: (r) => <StatusBadge status={r.Status} /> },
        ]}
      />
    </div>
  </div>
);

export const AdminCommissionsPage = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Commission Management</h2>
    <DataTable
      data={COMMISSIONS_DATA}
      columns={[
        { header: 'Booking #', accessor: 'BookingNumber', render: (r) => <strong className="text-[#4A001D]">{r.BookingNumber}</strong> },
        { header: 'Vendor', accessor: 'VendorName' },
        { header: 'Rental Amount', accessor: 'RentalAmount', render: (r) => formatCurrency(r.RentalAmount) },
        { header: 'Rate', accessor: 'CommissionPercent', render: (r) => `${r.CommissionPercent}%` },
        { header: 'Commission', accessor: 'CommissionAmount', render: (r) => <strong className="text-[#4A001D]">{formatCurrency(r.CommissionAmount)}</strong> },
        { header: 'Vendor Earnings', accessor: 'VendorEarnings', render: (r) => formatCurrency(r.VendorEarnings) },
        { header: 'Status', accessor: 'Status', render: (r) => <StatusBadge status={r.Status} /> },
      ]}
    />
  </div>
);

export const AdminPayoutsPage = () => {
  const { showToast } = useToast();
  const [payouts, setPayouts] = useState(PAYOUTS_DATA);
  const release = (id) => {
    setPayouts((prev) => prev.map((p) => (p.PayoutId === id ? { ...p, Status: 'Paid', Reference: `NEFT-${Date.now().toString().slice(-6)}` } : p)));
    showToast('Vendor payout released successfully!', 'success');
  };
  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Vendor Payouts</h2>
      <DataTable
        data={payouts}
        columns={[
          { header: 'Vendor', accessor: 'VendorName', render: (r) => <strong className="text-[#4A001D]">{r.VendorName}</strong> },
          { header: 'Period', accessor: 'Period' },
          { header: 'Bank', accessor: 'BankAccount' },
          { header: 'Amount', accessor: 'Amount', render: (r) => <strong>{formatCurrency(r.Amount)}</strong> },
          { header: 'Status', accessor: 'Status', render: (r) => <StatusBadge status={r.Status} /> },
          {
            header: 'Action',
            sortable: false,
            render: (r) =>
              r.Status !== 'Paid' ? (
                <button onClick={() => release(r.PayoutId)} className="btn-gold px-3 py-1 rounded-lg text-[11px] font-semibold cursor-pointer">
                  Release Payout
                </button>
              ) : (
                <span className="text-xs text-[#5C444A]">{r.Reference}</span>
              ),
          },
        ]}
      />
    </div>
  );
};

export const AdminReviewsPage = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Reviews Management</h2>
    <DataTable
      data={REVIEWS_DATA}
      columns={[
        { header: 'Customer', accessor: 'CustomerName' },
        { header: 'Lehenga', accessor: 'LehengaName' },
        { header: 'Rating', accessor: 'Rating', render: (r) => `${r.Rating} ★` },
        { header: 'Comment', accessor: 'Comment' },
        { header: 'Status', accessor: 'Status', render: (r) => <StatusBadge status={r.Status} /> },
      ]}
    />
  </div>
);

export const AdminReportsPage = () => (
  <div className="space-y-6">
    <div className="flex items-center gap-2">
      <BarChart3 className="w-6 h-6 text-[#D4A33B]" />
      <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Reports &amp; Analytics</h2>
    </div>
    <div className="luxury-card rounded-2xl p-6">
      <h3 className="font-display text-lg font-semibold text-[#4A001D] mb-4">Half-Year Revenue vs Commission</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={ANALYTICS_MONTHLY}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E9D8C0" />
            <XAxis dataKey="month" stroke="#5C444A" />
            <YAxis stroke="#5C444A" tickFormatter={(v) => `₹${v / 100000}L`} />
            <Tooltip formatter={(val) => formatCurrency(val)} />
            <Bar dataKey="revenue" fill="#4A001D" radius={[6, 6, 0, 0]} name="Revenue" />
            <Bar dataKey="commission" fill="#D4A33B" radius={[6, 6, 0, 0]} name="Commission" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

export const AdminAuditLogsPage = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Security &amp; Audit Logs</h2>
    <DataTable
      data={AUDIT_LOGS_DATA}
      columns={[
        { header: 'Actor', accessor: 'Actor', render: (r) => <strong className="text-[#4A001D]">{r.Actor}</strong> },
        { header: 'Action', accessor: 'Action' },
        { header: 'Entity', accessor: 'Entity' },
        { header: 'Timestamp', accessor: 'Timestamp' },
        { header: 'IP Address', accessor: 'IP' },
      ]}
    />
  </div>
);

export const AdminSettingsPage = () => {
  const { showToast } = useToast();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        showToast('Platform settings saved.', 'success');
      }}
      className="max-w-2xl luxury-card rounded-2xl p-6 sm:p-8 space-y-5"
    >
      <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Platform Settings</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <FormField label="Platform Name" defaultValue="RANI – Rent. Celebrate. Repeat." />
        <FormField label="Default Commission (%)" type="number" defaultValue="15" />
        <FormField label="Support Email" defaultValue="concierge@rani.in" />
        <FormField label="Database Engine" defaultValue="Microsoft SQL Server" disabled />
      </div>
      <button type="submit" className="btn-royal px-7 py-2.5 rounded-full text-xs font-semibold cursor-pointer">
        Save Settings
      </button>
    </form>
  );
};
