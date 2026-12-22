import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import BrandLogo from '../../../components/common/BrandLogo';
import FormField from '../../../components/forms/FormField';
import { useToast } from '../../../context/ToastContext';

const ForgotPasswordPage = () => {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      showToast('Enter a valid email address.', 'error');
      return;
    }
    setSent(true);
    showToast('Password reset link sent to your email.', 'success');
  };

  return (
    <div className="min-h-screen bg-[#FFF8EF] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#D4A33B]/45 shadow-xl p-8 text-center">
        <BrandLogo size="lg" className="mx-auto mb-4" />
        {sent ? (
          <div className="space-y-4">
            <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-600" />
            <h1 className="font-display text-2xl font-semibold text-[#4A001D]">Check Your Inbox</h1>
            <p className="text-sm text-[#5C444A]">
              We sent a reset token link to <strong>{email}</strong>.
            </p>
            <Link to="/reset-password" className="btn-royal inline-block px-6 py-2.5 rounded-full text-xs font-semibold">
              Proceed to Reset Password
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div className="text-center mb-4">
              <h1 className="font-display text-2xl font-semibold text-[#4A001D]">Forgot Password</h1>
              <p className="text-xs text-[#5C444A] mt-1">Enter your registered email to receive a reset link.</p>
            </div>
            <FormField
              label="Email Address"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
            />
            <button type="submit" className="btn-royal w-full py-3 rounded-full text-sm font-semibold cursor-pointer">
              Send Reset Link
            </button>
          </form>
        )}
        <Link to="/login" className="inline-flex items-center gap-1.5 text-xs text-[#4A001D] mt-6 hover:text-[#A07219]">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Login
        </Link>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
