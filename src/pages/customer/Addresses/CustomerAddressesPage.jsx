import React, { useState } from 'react';
import { MapPin, Plus, Trash2 } from 'lucide-react';
import FormField from '../../../components/forms/FormField';
import ConfirmModal from '../../../components/modals/ConfirmModal';
import { ADDRESSES_DATA } from '../../../data/mockData';
import { useToast } from '../../../context/ToastContext';

const CustomerAddressesPage = () => {
  const { showToast } = useToast();
  const [addresses, setAddresses] = useState(ADDRESSES_DATA);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ Label: 'Home', FullName: '', Mobile: '', Line1: '', City: '', State: '', Pincode: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.Line1 || !form.City || !form.Pincode) {
      showToast('Please fill required address fields.', 'error');
      return;
    }
    setAddresses((prev) => [...prev, { ...form, AddressId: Date.now(), IsDefault: false }]);
    setOpen(false);
    setForm({ Label: 'Home', FullName: '', Mobile: '', Line1: '', City: '', State: '', Pincode: '' });
    showToast('New address saved.', 'success');
  };

  const handleDelete = (id) => {
    setAddresses((prev) => prev.filter((a) => a.AddressId !== id));
    showToast('Address removed.', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#4A001D]">My Addresses</h2>
          <p className="text-xs text-[#5C444A] mt-1">Manage home and wedding venue delivery addresses.</p>
        </div>
        <button onClick={() => setOpen(true)} className="btn-royal px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 cursor-pointer">
          <Plus className="w-4 h-4" /> Add Address
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {addresses.map((addr) => (
          <div key={addr.AddressId} className="luxury-card rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D4A33B]" />
                <h3 className="font-display text-base font-semibold text-[#4A001D]">{addr.Label}</h3>
                {addr.IsDefault && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#4A001D] text-[#E8C77B]">Default</span>
                )}
              </div>
              <button onClick={() => handleDelete(addr.AddressId)} className="text-rose-600 hover:text-rose-800 cursor-pointer">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs text-[#5C444A] space-y-1">
              <p className="font-medium text-[#24151A]">{addr.FullName} • {addr.Mobile}</p>
              <p>{addr.Line1}</p>
              <p>{addr.City}, {addr.State} - {addr.Pincode}</p>
            </div>
          </div>
        ))}
      </div>

      <ConfirmModal isOpen={open} onClose={() => setOpen(false)} title="Add Delivery Address">
        <form onSubmit={handleAdd} className="space-y-4">
          <FormField label="Label" as="select" value={form.Label} onChange={(e) => setForm({ ...form, Label: e.target.value })} options={['Home', 'Wedding Venue', 'Office', 'Other']} />
          <div className="grid sm:grid-cols-2 gap-3">
            <FormField label="Recipient Name" required value={form.FullName} onChange={(e) => setForm({ ...form, FullName: e.target.value })} />
            <FormField label="Mobile" required value={form.Mobile} onChange={(e) => setForm({ ...form, Mobile: e.target.value })} />
          </div>
          <FormField label="Street Address" required value={form.Line1} onChange={(e) => setForm({ ...form, Line1: e.target.value })} />
          <div className="grid sm:grid-cols-3 gap-3">
            <FormField label="City" required value={form.City} onChange={(e) => setForm({ ...form, City: e.target.value })} />
            <FormField label="State" required value={form.State} onChange={(e) => setForm({ ...form, State: e.target.value })} />
            <FormField label="Pincode" required value={form.Pincode} onChange={(e) => setForm({ ...form, Pincode: e.target.value })} />
          </div>
          <button type="submit" className="btn-royal w-full py-2.5 rounded-full text-xs font-semibold cursor-pointer">Save Address</button>
        </form>
      </ConfirmModal>
    </div>
  );
};

export default CustomerAddressesPage;
