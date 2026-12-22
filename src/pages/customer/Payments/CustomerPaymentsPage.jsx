import React from 'react';
import DataTable from '../../../components/tables/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import { PAYMENTS_DATA, REFUNDS_DATA } from '../../../data/mockData';
import { formatCurrency, formatDate } from '../../../utils/formatters';

const CustomerPaymentsPage = ({ mode = 'payments' }) => {
  if (mode === 'refunds') {
    const columns = [
      { header: 'Booking #', accessor: 'BookingNumber', render: (r) => <strong className="text-[#4A001D]">{r.BookingNumber}</strong> },
      { header: 'Refund Type', accessor: 'Type' },
      { header: 'Deposit', accessor: 'DepositAmount', render: (r) => formatCurrency(r.DepositAmount) },
      { header: 'Deduction', accessor: 'DamageDeduction', render: (r) => formatCurrency(r.DamageDeduction) },
      { header: 'Refunded', accessor: 'RefundAmount', render: (r) => <strong>{formatCurrency(r.RefundAmount)}</strong> },
      { header: 'Status', accessor: 'Status', render: (r) => <StatusBadge status={r.Status} /> },
      { header: 'Date', accessor: 'ProcessedAt', render: (r) => formatDate(r.ProcessedAt) },
    ];
    return (
      <div className="space-y-6">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Refund History</h2>
          <p className="text-xs text-[#5C444A] mt-1">Track refundable security deposits and settlement timestamps.</p>
        </div>
        <DataTable columns={columns} data={REFUNDS_DATA} searchPlaceholder="Search booking number..." />
      </div>
    );
  }

  if (mode === 'deposits') {
    const columns = [
      { header: 'Booking #', accessor: 'BookingNumber', render: (r) => <strong className="text-[#4A001D]">{r.BookingNumber}</strong> },
      { header: 'Deposit Held', accessor: 'SecurityDeposit', render: (r) => <strong>{formatCurrency(r.SecurityDeposit)}</strong> },
      { header: 'Payment Method', accessor: 'Method' },
      { header: 'Collected On', accessor: 'PaidAt', render: (r) => formatDate(r.PaidAt) },
      { header: 'Status', accessor: 'Status', render: () => <StatusBadge status="Active" /> },
    ];
    return (
      <div className="space-y-6">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Security Deposit Details</h2>
          <p className="text-xs text-[#5C444A] mt-1">100% refundable deposits released within 48 hours of return inspection.</p>
        </div>
        <DataTable columns={columns} data={PAYMENTS_DATA} searchPlaceholder="Search booking number..." />
      </div>
    );
  }

  const columns = [
    { header: 'Booking #', accessor: 'BookingNumber', render: (r) => <strong className="text-[#4A001D]">{r.BookingNumber}</strong> },
    { header: 'Txn Reference', accessor: 'TransactionRef' },
    { header: 'Method', accessor: 'Method' },
    { header: 'Amount', accessor: 'Amount', render: (r) => <strong>{formatCurrency(r.Amount)}</strong> },
    { header: 'Paid On', accessor: 'PaidAt', render: (r) => formatDate(r.PaidAt) },
    { header: 'Status', accessor: 'Status', render: (r) => <StatusBadge status={r.Status} /> },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Payments &amp; Invoices</h2>
        <p className="text-xs text-[#5C444A] mt-1">View all completed rental payments and transaction references.</p>
      </div>
      <DataTable columns={columns} data={PAYMENTS_DATA} searchPlaceholder="Search booking or reference..." />
    </div>
  );
};

export default CustomerPaymentsPage;
