import React, { useState } from 'react';
import { Eye, Undo2 } from 'lucide-react';
import DataTable from '../../../components/tables/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import ConfirmModal from '../../../components/modals/ConfirmModal';
import BookingTimeline from '../../../components/common/BookingTimeline';
import { BOOKINGS_DATA } from '../../../data/mockData';
import { formatCurrency, formatDate } from '../../../utils/formatters';
import { useToast } from '../../../context/ToastContext';

const CustomerBookingsPage = () => {
  const { showToast } = useToast();
  const [bookings, setBookings] = useState(BOOKINGS_DATA);
  const [selected, setSelected] = useState(null);

  const handleRequestReturn = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) => (b.BookingId === bookingId ? { ...b, BookingStatus: 'Return Requested' } : b))
    );
    setSelected(null);
    showToast('Return pickup requested! Our courier will contact you shortly.', 'success');
  };

  const columns = [
    { header: 'Booking #', accessor: 'BookingNumber', render: (r) => <strong className="text-[#4A001D]">{r.BookingNumber}</strong> },
    {
      header: 'Lehenga',
      accessor: 'LehengaName',
      render: (r) => (
        <div className="flex items-center gap-2.5">
          <img src={r.LehengaImage} alt="" className="w-9 h-11 rounded object-cover" />
          <div>
            <p className="font-medium text-xs text-[#24151A]">{r.LehengaName}</p>
            <p className="text-[11px] text-[#5C444A]">Size {r.SizeCode} • {r.VendorName}</p>
          </div>
        </div>
      ),
    },
    { header: 'Start Date', accessor: 'RentalStartDate', render: (r) => formatDate(r.RentalStartDate) },
    { header: 'End Date', accessor: 'RentalEndDate', render: (r) => formatDate(r.RentalEndDate) },
    { header: 'Total', accessor: 'TotalAmount', render: (r) => <strong>{formatCurrency(r.TotalAmount)}</strong> },
    { header: 'Status', accessor: 'BookingStatus', render: (r) => <StatusBadge status={r.BookingStatus} /> },
    {
      header: 'Action',
      sortable: false,
      render: (r) => (
        <button
          onClick={() => setSelected(r)}
          className="px-3 py-1.5 rounded-lg bg-[#FFF8EF] border border-[#D4A33B]/50 text-[#4A001D] text-xs font-medium inline-flex items-center gap-1 hover:bg-[#4A001D] hover:text-[#E8C77B] cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" /> Details
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#4A001D]">My Bookings &amp; Tracking</h2>
        <p className="text-xs text-[#5C444A] mt-1">Track deliveries, inspect rental history, or initiate a doorstep return.</p>
      </div>

      <DataTable
        columns={columns}
        data={bookings}
        searchPlaceholder="Search booking number or lehenga..."
        filterKey="BookingStatus"
        filterOptions={['Confirmed', 'Active Rental', 'Return Requested', 'Completed']}
      />

      <ConfirmModal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `Booking ${selected.BookingNumber}` : ''}
        maxWidth="max-w-3xl"
      >
        {selected && (
          <div className="space-y-6">
            <BookingTimeline currentStatus={selected.BookingStatus} />

            <div className="grid sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-[#FFF8EF] border border-[#E9D8C0] text-xs">
              <div><span className="text-[#5C444A] block">Lehenga</span><strong className="text-[#4A001D]">{selected.LehengaName}</strong></div>
              <div><span className="text-[#5C444A] block">Boutique</span><strong>{selected.VendorName}</strong></div>
              <div><span className="text-[#5C444A] block">Rental Dates</span><strong>{formatDate(selected.RentalStartDate)} – {formatDate(selected.RentalEndDate)}</strong></div>
              <div><span className="text-[#5C444A] block">Size</span><strong>{selected.SizeCode}</strong></div>
              <div><span className="text-[#5C444A] block">Rental Amount</span><strong>{formatCurrency(selected.RentalAmount)}</strong></div>
              <div><span className="text-[#5C444A] block">Refundable Security Deposit</span><strong>{formatCurrency(selected.SecurityDeposit)}</strong></div>
              <div className="sm:col-span-2"><span className="text-[#5C444A] block">Delivery Address</span><strong>{selected.Address}</strong></div>
            </div>

            {selected.BookingStatus === 'Active Rental' && (
              <div className="flex justify-end">
                <button
                  onClick={() => handleRequestReturn(selected.BookingId)}
                  className="btn-royal px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Undo2 className="w-4 h-4" /> Request Return Pickup
                </button>
              </div>
            )}
          </div>
        )}
      </ConfirmModal>
    </div>
  );
};

export default CustomerBookingsPage;
