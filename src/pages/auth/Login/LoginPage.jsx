import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, Sparkles } from 'lucide-react';
import BrandLogo from '../../../components/common/BrandLogo';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import { ROLES } from '../../../utils/formatters';
import { BRAND_MEDIA } from '../../../data/mockData';

const ROLE_OPTIONS = [
  { key: ROLES.CUSTOMER, label: 'Customer', email: 'ananya.sharma@example.com' },
  { key: ROLES.VENDOR, label: 'Vendor', email: 'concierge@maharaniheritage.in' },
  { key: ROLES.ADMIN, label: 'Admin', email: 'admin@rani.in' },
];

const LoginPage = () => {
  const { login, getDashboardPath } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [role, setRole] = useState(ROLES.CUSTOMER);
  const [email, setEmail] = useState('ananya.sharma@example.com');
  const [password, setPassword] = useState('rani@1234');
  const [showPwd, setShowPwd] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleRoleSwitch = (nextRole) => {
    setRole(nextRole);
    const preset = ROLE_OPTIONS.find((r) => r.key === nextRole);
    if (preset) setEmail(preset.email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      showToast('Please enter both email and password.', 'error');
      return;
    }
    setSubmitting(true);
    const user = await login({ email, password, role });
    setSubmitting(false);
    showToast(`Welcome back, ${user.fullName}!`, 'success');
    navigate(getDashboardPath(user.role));
  };

  return (
    <div className="min-h-screen bg-[#FFF8EF] flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-5xl w-full grid lg:grid-cols-12 rounded-3xl overflow-hidden bg-white border border-[#D4A33B]/45 shadow-2xl">
        {/* Left Editorial Visual */}
        <div className="hidden lg:block lg:col-span-5 relative bg-[#4A001D]">
          <img
            src={BRAND_MEDIA.heroBridal}
            alt="RANI Bridal Couture"
            className="w-full h-full object-cover object-right opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#4A001D] via-[#4A001D]/45 to-transparent p-8 flex flex-col justify-end text-[#FFF8EF]">
            <Sparkles className="w-6 h-6 text-[#E8C77B] mb-3" />
            <h2 className="font-display text-3xl font-semibold leading-snug">
              Rent. Celebrate. <span className="text-[#E8C77B] italic">Repeat.</span>
            </h2>
            <p className="text-xs text-[#FFF8EF]/80 mt-2 leading-relaxed">
              Access your saved wishlist, track bridal deliveries, manage boutique listings, or govern the RANI platform.
            </p>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
          <div className="text-center mb-6">
            <Link to="/" className="inline-block mb-3">
              <BrandLogo size="lg" />
            </Link>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#4A001D]">
              Sign In to RANI
            </h1>
            <p className="text-xs text-[#5C444A] mt-1">Select your account type to continue</p>
          </div>

          {/* Role Switcher */}
          <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-[#FFF8EF] border border-[#E9D8C0] mb-6">
            {ROLE_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => handleRoleSwitch(opt.key)}
                className={`py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  role === opt.key
                    ? 'bg-[#4A001D] text-[#E8C77B] shadow-sm'
                    : 'text-[#5C444A] hover:text-[#4A001D]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#4A001D] mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#5C444A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E9D8C0] text-sm focus:outline-none focus:border-[#D4A33B]"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-medium text-[#4A001D]">Password</label>
                <Link to="/forgot-password" className="text-[11px] font-medium text-[#A07219] hover:text-[#4A001D]">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#5C444A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-[#E9D8C0] text-sm focus:outline-none focus:border-[#D4A33B]"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C444A] hover:text-[#4A001D] cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-royal w-full py-3 rounded-full text-sm font-semibold cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Signing in...' : `Sign In as ${role}`}
            </button>
          </form>

          <p className="mt-4 p-3 rounded-xl bg-[#FFF8EF] border border-[#E9D8C0] text-[11px] text-[#5C444A] text-center">
            Demo Mode: Pre-filled {role} credentials ready — click Sign In to explore the {role.toLowerCase()} panel.
          </p>

          {role !== ROLES.ADMIN && (
            <p className="mt-6 text-center text-xs text-[#5C444A]">
              New to RANI?{' '}
              <Link to={`/register?role=${role}`} className="font-semibold text-[#4A001D] hover:text-[#A07219]">
                Create {role} Account
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
