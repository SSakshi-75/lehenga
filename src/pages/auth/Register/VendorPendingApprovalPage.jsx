import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ShieldCheck } from 'lucide-react';
import BrandLogo from '../../../components/common/BrandLogo';
import { useAuth } from '../../../context/AuthContext';

const VendorPendingApprovalPage = () => {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen bg-[#FFF8EF] flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-white rounded-3xl border-2 border-[#D4A33B]/50 shadow-2xl p-8 sm:p-10 text-center space-y-5">
        <BrandLogo size="lg" className="mx-auto" />
        <div className="w-16 h-16 mx-auto rounded-full bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-700">
          <Clock className="w-8 h-8" />
        </div>
        <h1 className="font-display text-3xl font-semibold text-[#4A001D]">
          Application Under Review
        </h1>
        <p className="text-sm text-[#5C444A] leading-relaxed">
          Thank you, <strong>{user?.businessName || user?.fullName || 'Partner'}</strong>! Our admin team is verifying your GST, PAN, and boutique documents. Approval typically takes <strong>24–48 hours</strong>.
        </p>
        <div className="p-4 rounded-2xl bg-[#FFF8EF] border border-[#E9D8C0] text-xs text-[#4A001D] flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#D4A33B]" />
          You will receive an email &amp; SMS as soon as your boutique studio is activated.
        </div>
        <div className="flex flex-wrap gap-3 justify-center pt-2">
          <Link to="/" className="btn-royal px-6 py-2.5 rounded-full text-xs font-semibold">
            Return to Homepage
          </Link>
          <button onClick={logout} className="btn-outline-royal px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default VendorPendingApprovalPage;
