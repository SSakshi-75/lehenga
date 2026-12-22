import React, { useState } from 'react';
import { CalendarDays, Lock } from 'lucide-react';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import FormField from '../../components/forms/FormField';
import {
  BOOKINGS_DATA,
  RETURNS_DATA,
  DAMAGE_REPORTS_DATA,
  COMMISSIONS_DATA,
  PAYOUTS_DATA,
  REVIEWS_DATA,
  CATEGORIES_DATA,
  LEHENGAS_DATA,
} from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';

export const VendorProfilePage = () => {
  const { showToast } = useToast();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        showToast('Boutique profile updated!', 'success');
      }}
      className="max-w-3xl luxury-card rounded-2xl p-6 sm:p-8 space-y-5"
    >
      <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Boutique Profile</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <FormField label="Business Name" defaultValue="Maharani Heritage Couture" />
        <FormField label="Owner Name" defaultValue="Meera Rathore" />
        <FormField label="Business Email" defaultValue="concierge@maharaniheritage.in" />
        <FormField label="Mobile" defaultValue="+91 98290 11223" />
        <FormField label="GST Number" defaultValue="08AABCM1234F1Z5" />
        <FormField label="PAN Number" defaultValue="AABCM1234F" />
      </div>
      <FormField label="Address" as="textarea" defaultValue="14, Johari Bazaar, Pink City, Jaipur, Rajasthan - 302003" />
      <button type="submit" className="btn-royal px-7 py-2.5 rounded-full text-xs font-semibold cursor-pointer">Save Profile</button>
    </form>
  );
};

export const VendorCategoriesPage = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Categories</h2>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {CATEGORIES_DATA.map((c) => (
        <div key={c.CategoryId} className="luxury-card rounded-2xl p-4 flex items-center gap-4">
          <img src={c.ImageUrl} alt="" className="w-16 h-20 rounded-xl object-cover" />
          <div>
            <h3 className="font-display text-lg font-semibold text-[#4A001D]">{c.CategoryName}</h3>
            <p className="text-xs text-[#5C444A]">{c.LehengaCount} styles in marketplace</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const VendorInventoryPage = () => {
  const { showToast } = useToast();
  const [lehengaId, setLehengaId] = useState(LEHENGAS_DATA[0].LehengaId);
  const [blockDate, setBlockDate] = useState('2027-01-25');
  const [reason, setReason] = useState('Offline bridal trial booking');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Inventory &amp; Availability Calendar</h2>
        <p className="text-xs text-[#5C444A] mt-1">Block lehenga dates manually for offline fittings, maintenance, or cleaning.</p>
      </div>
      <div className="grid lg:grid-cols-12 gap-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            showToast(`Date ${blockDate} blocked successfully for selected lehenga.`, 'success');
          }}
          className="lg:col-span-5 luxury-card rounded-2xl p-6 space-y-4"
        >
          <div className="flex items-center gap-2 font-display text-lg font-semibold text-[#4A001D]">
            <Lock className="w-4 h-4 text-[#D4A33B]" /> Block Lehenga Dates
          </div>
          <FormField
            label="Select Lehenga"
            as="select"
            value={lehengaId}
            onChange={(e) => setLehengaId(e.target.value)}
            options={LEHENGAS_DATA.map((l) => ({ label: l.Name, value: l.LehengaId }))}
          />
          <FormField label="Date to Block" type="date" value={blockDate} onChange={(e) => setBlockDate(e.target.value)} />
          <FormField label="Reason" value={reason} onChange={(e) => setReason(e.target.value)} />
          <button type="submit" className="btn-royal w-full py-2.5 rounded-full text-xs font-semibold cursor-pointer">Block Date</button>
        </form>

        <div className="lg:col-span-7 luxury-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 font-display text-lg font-semibold text-[#4A001D]">
            <CalendarDays className="w-4 h-4 text-[#D4A33B]" /> Upcoming Reserved Slots
          </div>
          <div className="space-y-3">
            {LEHENGAS_DATA.filter((l) => l.BookedDates?.length > 0).map((l) => (
              <div key={l.LehengaId} className="p-3.5 rounded-xl bg-[#FFF8EF] border border-[#E9D8C0] flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#4A001D]">{l.Name}</p>
                  <p className="text-xs text-[#5C444A]">Stock: {l.AvailableQuantity} • Blocked: {l.BookedDates.join(', ')}</p>
                </div>
                <StatusBadge status="Active" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const VendorBookingsPage = () => {
  const { showToast } = useToast();
  const [bookings, setBookings] = useState(BOOKINGS_DATA);
  const advanceStatus = (id, next) => {
    setBookings((prev) => prev.map((b) => (b.BookingId === id ? { ...b, BookingStatus: next } : b)));
    showToast(`Booking updated to ${next}.`, 'success');
  };

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Boutique Bookings</h2>
      <DataTable
        data={bookings}
        filterKey="BookingStatus"
        filterOptions={['Confirmed', 'Active Rental', 'Return Requested', 'Completed']}
        columns={[
          { header: 'Booking #', accessor: 'BookingNumber', render: (r) => <strong className="text-[#4A001D]">{r.BookingNumber}</strong> },
          { header: 'Customer', accessor: 'CustomerName' },
          { header: 'Lehenga', accessor: 'LehengaName' },
          { header: 'Start', accessor: 'RentalStartDate', render: (r) => formatDate(r.RentalStartDate) },
          { header: 'Rent', accessor: 'RentalAmount', render: (r) => formatCurrency(r.RentalAmount) },
          { header: 'Status', accessor: 'BookingStatus', render: (r) => <StatusBadge status={r.BookingStatus} /> },
          {
            header: 'Action',
            sortable: false,
            render: (r) =>
              r.BookingStatus === 'Confirmed' ? (
                <button onClick={() => advanceStatus(r.BookingId, 'Dispatched')} className="btn-gold px-3 py-1 rounded-lg text-[11px] font-semibold cursor-pointer">
                  Mark Dispatched
                </button>
              ) : (
                <span className="text-xs text-[#5C444A]">—</span>
              ),
          },
        ]}
      />
    </div>
  );
};

export const VendorReturnsPage = ({ title = 'Return Requests & Inspections' }) => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-semibold text-[#4A001D]">{title}</h2>
    <DataTable
      data={RETURNS_DATA}
      columns={[
        { header: 'Booking #', accessor: 'BookingNumber', render: (r) => <strong className="text-[#4A001D]">{r.BookingNumber}</strong> },
        { header: 'Customer', accessor: 'CustomerName' },
        { header: 'Lehenga', accessor: 'LehengaName' },
        { header: 'Pickup Date', accessor: 'PickupDate', render: (r) => formatDate(r.PickupDate) },
        { header: 'Inspection', accessor: 'InspectionStatus', render: (r) => <StatusBadge status={r.InspectionStatus} /> },
        { header: 'Notes', accessor: 'Notes' },
      ]}
    />
  </div>
);

export const VendorDamageReportsPage = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Damage Reports &amp; Charges</h2>
    <DataTable
      data={DAMAGE_REPORTS_DATA}
      columns={[
        { header: 'Booking #', accessor: 'BookingNumber', render: (r) => <strong className="text-[#4A001D]">{r.BookingNumber}</strong> },
        { header: 'Lehenga', accessor: 'LehengaName' },
        { header: 'Severity', accessor: 'Severity' },
        { header: 'Issue', accessor: 'Issue' },
        { header: 'Charge', accessor: 'ChargeAmount', render: (r) => formatCurrency(r.ChargeAmount) },
        { header: 'Status', accessor: 'Status', render: (r) => <StatusBadge status={r.Status} /> },
      ]}
    />
  </div>
);

export const VendorBankAccountsPage = () => {
  const { showToast } = useToast();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        showToast('Bank account details saved securely.', 'success');
      }}
      className="max-w-2xl luxury-card rounded-2xl p-6 sm:p-8 space-y-4"
    >
      <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Bank Account Management</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <FormField label="Account Holder Name" defaultValue="Maharani Heritage Couture Pvt Ltd" />
        <FormField label="Bank Name" defaultValue="ICICI Bank" />
        <FormField label="Account Number" defaultValue="001205007810" />
        <FormField label="IFSC Code" defaultValue="ICIC0000012" />
      </div>
      <button type="submit" className="btn-royal px-7 py-2.5 rounded-full text-xs font-semibold cursor-pointer">Update Bank Details</button>
    </form>
  );
};

export const VendorEarningsPage = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Earnings &amp; Commission Breakdown</h2>
    <DataTable
      data={COMMISSIONS_DATA}
      columns={[
        { header: 'Booking #', accessor: 'BookingNumber', render: (r) => <strong className="text-[#4A001D]">{r.BookingNumber}</strong> },
        { header: 'Rental Amount', accessor: 'RentalAmount', render: (r) => formatCurrency(r.RentalAmount) },
        { header: 'Commission %', accessor: 'CommissionPercent', render: (r) => `${r.CommissionPercent}%` },
        { header: 'Commission Fee', accessor: 'CommissionAmount', render: (r) => formatCurrency(r.CommissionAmount) },
        { header: 'Net Earnings', accessor: 'VendorEarnings', render: (r) => <strong className="text-emerald-700">{formatCurrency(r.VendorEarnings)}</strong> },
        { header: 'Status', accessor: 'Status', render: (r) => <StatusBadge status={r.Status} /> },
      ]}
    />
  </div>
);

export const VendorPayoutsPage = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Payout History</h2>
    <DataTable
      data={PAYOUTS_DATA}
      columns={[
        { header: 'Period', accessor: 'Period' },
        { header: 'Bank Account', accessor: 'BankAccount' },
        { header: 'Reference', accessor: 'Reference' },
        { header: 'Amount', accessor: 'Amount', render: (r) => <strong>{formatCurrency(r.Amount)}</strong> },
        { header: 'Status', accessor: 'Status', render: (r) => <StatusBadge status={r.Status} /> },
      ]}
    />
  </div>
);

export const VendorReviewsPage = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Customer Reviews</h2>
    <DataTable
      data={REVIEWS_DATA}
      columns={[
        { header: 'Customer', accessor: 'CustomerName' },
        { header: 'Lehenga', accessor: 'LehengaName' },
        { header: 'Rating', accessor: 'Rating', render: (r) => `${r.Rating} ★` },
        { header: 'Comment', accessor: 'Comment' },
        { header: 'Date', accessor: 'CreatedAt', render: (r) => formatDate(r.CreatedAt) },
      ]}
    />
  </div>
);
