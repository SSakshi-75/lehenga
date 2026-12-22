import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Upload, Eye, EyeOff, FileCheck } from 'lucide-react';
import BrandLogo from '../../../components/common/BrandLogo';
import FormField from '../../../components/forms/FormField';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import { ROLES } from '../../../utils/formatters';

const RegisterPage = () => {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'Vendor' ? ROLES.VENDOR : ROLES.CUSTOMER;
  const { registerCustomer, registerVendor } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [role, setRole] = useState(initialRole);
  const [showPwd, setShowPwd] = useState(false);
  const [boutiquePreview, setBoutiquePreview] = useState(null);
  const [docNames, setDocNames] = useState([]);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    businessName: '',
    businessEmail: '',
    businessMobile: '',
    businessAddress: '',
    city: '',
    state: '',
    pincode: '',
    gstNumber: '',
    panNumber: '',
  });

  const handleChange = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleBoutiqueImage = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setBoutiquePreview(URL.createObjectURL(file));
    }
  };

  const handleDocs = (e) => {
    const files = Array.from(e.target.files || []);
    setDocNames(files.map((f) => f.name));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.mobile || form.password.length < 6) {
      showToast('Please complete all required fields (password min 6 chars).', 'error');
      return;
    }

    if (role === ROLES.VENDOR) {
      if (!form.businessName || !form.gstNumber || !form.panNumber) {
        showToast('Please provide Boutique Name, GST Number, and PAN Number.', 'error');
        return;
      }
      await registerVendor(form);
      showToast('Vendor application submitted! Pending admin approval.', 'success');
      navigate('/vendor-pending-approval');
    } else {
      await registerCustomer(form);
      showToast('Welcome to RANI! Your customer account is ready.', 'success');
      navigate('/customer/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8EF] py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#D4A33B]/45 shadow-2xl p-6 sm:p-10">
        <div className="text-center mb-6">
          <Link to="/" className="inline-block mb-3">
            <BrandLogo size="lg" />
          </Link>
          <h1 className="font-display text-3xl font-semibold text-[#4A001D]">
            {role === ROLES.VENDOR ? 'Partner Boutique Registration' : 'Create Your RANI Account'}
          </h1>
          <p className="text-xs text-[#5C444A] mt-1">
            {role === ROLES.VENDOR
              ? 'Join India’s premier luxury lehenga marketplace. Admin verification takes 24–48 hrs.'
              : 'Rent designer bridal & festive lehengas effortlessly.'}
          </p>
        </div>

        {/* Account Type Switch */}
        <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#FFF8EF] border border-[#E9D8C0] mb-8 max-w-sm mx-auto">
          {[ROLES.CUSTOMER, ROLES.VENDOR].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                role === r ? 'bg-[#4A001D] text-[#E8C77B]' : 'text-[#5C444A] hover:text-[#4A001D]'
              }`}
            >
              {r === ROLES.CUSTOMER ? 'Customer Signup' : 'Boutique Vendor'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#4A001D] mb-3 pb-2 border-b border-[#E9D8C0]">
              Account Details
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <FormField label="Full Name" required value={form.fullName} onChange={(e) => handleChange('fullName', e.target.value)} placeholder="Ananya Sharma" />
              <FormField label="Email Address" type="email" required value={form.email} onChange={(e) => handleChange('email', e.target.value)} placeholder="email@example.com" />
              <FormField label="Mobile Number" required value={form.mobile} onChange={(e) => handleChange('mobile', e.target.value)} placeholder="+91 98765 43210" />
              <div className="relative">
                <FormField
                  label="Password"
                  type={showPwd ? 'text' : 'password'}
                  required
                  value={form.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  placeholder="Min 6 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-3 top-[33px] text-[#5C444A] cursor-pointer"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          {role === ROLES.VENDOR && (
            <>
              <div>
                <h3 className="font-display text-lg font-semibold text-[#4A001D] mb-3 pb-2 border-b border-[#E9D8C0]">
                  Boutique &amp; Tax Information
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField label="Business / Boutique Name" required value={form.businessName} onChange={(e) => handleChange('businessName', e.target.value)} placeholder="Rajwada Bridal Emporium" />
                  <FormField label="Business Email" type="email" value={form.businessEmail} onChange={(e) => handleChange('businessEmail', e.target.value)} placeholder="orders@boutique.in" />
                  <FormField label="Business Mobile" value={form.businessMobile} onChange={(e) => handleChange('businessMobile', e.target.value)} placeholder="+91 98290 00000" />
                  <FormField label="GST Number" required value={form.gstNumber} onChange={(e) => handleChange('gstNumber', e.target.value)} placeholder="08AABCR3456P1Z1" />
                  <FormField label="PAN Number" required value={form.panNumber} onChange={(e) => handleChange('panNumber', e.target.value)} placeholder="AABCR3456P" />
                  <FormField label="City" required value={form.city} onChange={(e) => handleChange('city', e.target.value)} placeholder="Jaipur" />
                  <FormField label="State" required value={form.state} onChange={(e) => handleChange('state', e.target.value)} placeholder="Rajasthan" />
                  <FormField label="Pincode" required value={form.pincode} onChange={(e) => handleChange('pincode', e.target.value)} placeholder="302003" />
                </div>
                <FormField
                  className="mt-4"
                  label="Business Address"
                  as="textarea"
                  value={form.businessAddress}
                  onChange={(e) => handleChange('businessAddress', e.target.value)}
                  placeholder="Full showroom street address..."
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block border-2 border-dashed border-[#D4A33B]/60 rounded-2xl p-5 text-center cursor-pointer hover:bg-[#FFF8EF] transition-colors">
                  <input type="file" accept="image/*" onChange={handleBoutiqueImage} className="hidden" />
                  {boutiquePreview ? (
                    <img src={boutiquePreview} alt="Boutique preview" className="h-24 mx-auto rounded-lg object-cover mb-2" />
                  ) : (
                    <Upload className="w-7 h-7 mx-auto text-[#D4A33B] mb-2" />
                  )}
                  <p className="text-xs font-semibold text-[#4A001D]">Upload Boutique Image</p>
                  <p className="text-[11px] text-[#5C444A]">JPG, PNG (Max 5MB)</p>
                </label>

                <label className="block border-2 border-dashed border-[#D4A33B]/60 rounded-2xl p-5 text-center cursor-pointer hover:bg-[#FFF8EF] transition-colors">
                  <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={handleDocs} className="hidden" />
                  <FileCheck className="w-7 h-7 mx-auto text-[#D4A33B] mb-2" />
                  <p className="text-xs font-semibold text-[#4A001D]">Upload Business Documents</p>
                  <p className="text-[11px] text-[#5C444A]">
                    {docNames.length > 0 ? `${docNames.length} file(s): ${docNames.join(', ')}` : 'GST Certificate, PAN Card, License'}
                  </p>
                </label>
              </div>
            </>
          )}

          <button type="submit" className="btn-royal w-full py-3.5 rounded-full text-sm font-semibold cursor-pointer">
            {role === ROLES.VENDOR ? 'Submit Application for Approval' : 'Create Customer Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#5C444A]">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#4A001D] hover:text-[#A07219]">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
