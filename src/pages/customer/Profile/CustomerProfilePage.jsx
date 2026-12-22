import React, { useState } from 'react';
import FormField from '../../../components/forms/FormField';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';

const CustomerProfilePage = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [form, setForm] = useState({
    fullName: user?.fullName || 'Ananya Sharma',
    email: user?.email || 'ananya.sharma@example.com',
    mobile: user?.mobile || '+91 98765 43210',
    city: 'Jaipur',
    preferredSize: 'M',
  });

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Profile details updated successfully.', 'success');
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#4A001D]">My Profile</h2>
        <p className="text-xs text-[#5C444A] mt-1">Manage your personal contact information and sizing preference.</p>
      </div>

      <form onSubmit={handleSave} className="luxury-card rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <FormField label="Full Name" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
          <FormField label="Email Address" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <FormField label="Mobile Number" required value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
          <FormField label="Preferred City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          <FormField label="Default Lehenga Size" as="select" value={form.preferredSize} onChange={(e) => setForm({ ...form, preferredSize: e.target.value })} options={['XS', 'S', 'M', 'L', 'XL', 'XXL']} />
        </div>
        <button type="submit" className="btn-royal px-7 py-2.5 rounded-full text-xs font-semibold cursor-pointer">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default CustomerProfilePage;
