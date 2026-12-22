import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BrandLogo from '../../../components/common/BrandLogo';
import FormField from '../../../components/forms/FormField';
import { useToast } from '../../../context/ToastContext';

const ResetPasswordPage = () => {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.length < 6 || password !== confirm) {
      showToast('Passwords must match and be at least 6 characters.', 'error');
      return;
    }
    showToast('Password updated successfully! Please sign in.', 'success');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#FFF8EF] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#D4A33B]/45 shadow-xl p-8">
        <BrandLogo size="lg" className="mx-auto mb-4" />
        <h1 className="font-display text-2xl font-semibold text-[#4A001D] text-center">Reset Password</h1>
        <p className="text-xs text-[#5C444A] text-center mt-1 mb-6">Create a strong new password for your account.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="New Password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          <FormField label="Confirm Password" type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} />
          <button type="submit" className="btn-royal w-full py-3 rounded-full text-sm font-semibold cursor-pointer">
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
