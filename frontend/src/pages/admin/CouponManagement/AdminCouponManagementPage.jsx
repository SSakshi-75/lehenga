import React, { useState } from 'react';
import { Plus, Power } from 'lucide-react';
import DataTable from '../../../components/tables/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import ConfirmModal from '../../../components/modals/ConfirmModal';
import FormField from '../../../components/forms/FormField';
import { COUPONS_DATA } from '../../../data/mockData';
import { formatCurrency, formatDate } from '../../../utils/formatters';
import { useToast } from '../../../context/ToastContext';

const AdminCouponManagementPage = () => {
  const { showToast } = useToast();
  const [coupons, setCoupons] = useState(COUPONS_DATA);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    Code: '',
    DiscountType: 'Percentage',
    DiscountValue: 10,
    MinAmount: 5000,
    MaxDiscount: 1500,
    StartDate: '2026-12-22',
    EndDate: '2027-03-31',
    UsageLimit: 200,
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.Code.trim()) return;
    setCoupons((prev) => [
      { ...form, Code: form.Code.toUpperCase(), CouponId: Date.now(), UsedCount: 0, Status: 'Active' },
      ...prev,
    ]);
    setOpen(false);
    showToast(`Coupon ${form.Code.toUpperCase()} created!`, 'success');
  };

  const toggleStatus = (id) => {
    setCoupons((prev) =>
      prev.map((c) => (c.CouponId === id ? { ...c, Status: c.Status === 'Active' ? 'Inactive' : 'Active' } : c))
    );
    showToast('Coupon status toggled.', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Coupon Management</h2>
          <p className="text-xs text-[#5C444A] mt-1">Create promotional codes and monitor usage limits across bookings.</p>
        </div>
        <button onClick={() => setOpen(true)} className="btn-royal px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 cursor-pointer">
          <Plus className="w-4 h-4" /> Create Coupon
        </button>
      </div>

      <DataTable
        data={coupons}
        filterKey="Status"
        filterOptions={['Active', 'Inactive']}
        columns={[
          { header: 'Code', accessor: 'Code', render: (r) => <strong className="text-[#4A001D] tracking-wide">{r.Code}</strong> },
          { header: 'Type', accessor: 'DiscountType' },
          { header: 'Value', accessor: 'DiscountValue', render: (r) => (r.DiscountType === 'Percentage' ? `${r.DiscountValue}%` : formatCurrency(r.DiscountValue)) },
          { header: 'Min Order', accessor: 'MinAmount', render: (r) => formatCurrency(r.MinAmount) },
          { header: 'Valid Until', accessor: 'EndDate', render: (r) => formatDate(r.EndDate) },
          { header: 'Used / Limit', accessor: 'UsedCount', render: (r) => `${r.UsedCount} / ${r.UsageLimit}` },
          { header: 'Status', accessor: 'Status', render: (r) => <StatusBadge status={r.Status} /> },
          {
            header: 'Action',
            sortable: false,
            render: (r) => (
              <button onClick={() => toggleStatus(r.CouponId)} className="p-1.5 rounded-lg border border-[#E9D8C0] text-[#4A001D] hover:bg-[#FFF8EF] cursor-pointer" title="Toggle Status">
                <Power className="w-3.5 h-3.5" />
              </button>
            ),
          },
        ]}
      />

      <ConfirmModal isOpen={open} onClose={() => setOpen(false)} title="Create New Coupon">
        <form onSubmit={handleCreate} className="space-y-4">
          <FormField label="Coupon Code" required value={form.Code} onChange={(e) => setForm({ ...form, Code: e.target.value })} placeholder="ROYALWEDDING20" />
          <div className="grid sm:grid-cols-2 gap-3">
            <FormField label="Discount Type" as="select" value={form.DiscountType} onChange={(e) => setForm({ ...form, DiscountType: e.target.value })} options={['Percentage', 'Fixed']} />
            <FormField label="Discount Value" type="number" required value={form.DiscountValue} onChange={(e) => setForm({ ...form, DiscountValue: Number(e.target.value) })} />
            <FormField label="Minimum Amount (₹)" type="number" value={form.MinAmount} onChange={(e) => setForm({ ...form, MinAmount: Number(e.target.value) })} />
            <FormField label="Maximum Discount (₹)" type="number" value={form.MaxDiscount} onChange={(e) => setForm({ ...form, MaxDiscount: Number(e.target.value) })} />
            <FormField label="Start Date" type="date" value={form.StartDate} onChange={(e) => setForm({ ...form, StartDate: e.target.value })} />
            <FormField label="End Date" type="date" value={form.EndDate} onChange={(e) => setForm({ ...form, EndDate: e.target.value })} />
          </div>
          <FormField label="Usage Limit" type="number" value={form.UsageLimit} onChange={(e) => setForm({ ...form, UsageLimit: Number(e.target.value) })} />
          <button type="submit" className="btn-royal w-full py-2.5 rounded-full text-xs font-semibold cursor-pointer">Save Coupon</button>
        </form>
      </ConfirmModal>
    </div>
  );
};

export default AdminCouponManagementPage;
