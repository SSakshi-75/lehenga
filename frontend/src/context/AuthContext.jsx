import React, { createContext, useContext, useState, useEffect } from 'react';
import { ROLES } from '../utils/formatters';

const AuthContext = createContext(null);

const DEMO_USERS = {
  Customer: {
    userId: 301,
    fullName: 'Ananya Sharma',
    email: 'ananya.sharma@example.com',
    mobile: '+91 98765 43210',
    role: ROLES.CUSTOMER,
    approvalStatus: 'Approved',
  },
  Vendor: {
    userId: 201,
    vendorId: 101,
    fullName: 'Meera Rathore',
    businessName: 'Maharani Heritage Couture',
    email: 'concierge@maharaniheritage.in',
    mobile: '+91 98290 11223',
    role: ROLES.VENDOR,
    approvalStatus: 'Approved',
  },
  Admin: {
    userId: 1,
    fullName: 'Aarav Singhania',
    email: 'admin@rani.in',
    mobile: '+91 98000 00001',
    role: ROLES.ADMIN,
    approvalStatus: 'Approved',
  },
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('rani_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('rani_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('rani_user');
    }
  }, [user]);

  // Frontend demo login (swappable with authService.login when backend connects)
  const login = async ({ email, password, role = ROLES.CUSTOMER }) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    const base = DEMO_USERS[role] || DEMO_USERS.Customer;
    const nextUser = {
      ...base,
      email: email || base.email,
      role,
    };
    setUser(nextUser);
    localStorage.setItem('rani_access_token', 'demo-jwt-token-rani');
    setLoading(false);
    return nextUser;
  };

  const registerCustomer = async (form) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 450));
    const nextUser = {
      userId: Date.now(),
      fullName: form.fullName,
      email: form.email,
      mobile: form.mobile,
      role: ROLES.CUSTOMER,
      approvalStatus: 'Approved',
    };
    setUser(nextUser);
    localStorage.setItem('rani_access_token', 'demo-jwt-token-rani');
    setLoading(false);
    return nextUser;
  };

  const registerVendor = async (form) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    const nextUser = {
      userId: Date.now(),
      vendorId: Date.now(),
      fullName: form.fullName,
      businessName: form.businessName,
      email: form.email,
      mobile: form.mobile,
      city: form.city,
      role: ROLES.VENDOR,
      approvalStatus: 'Pending',
    };
    setUser(nextUser);
    localStorage.setItem('rani_access_token', 'demo-jwt-token-rani');
    setLoading(false);
    return nextUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('rani_access_token');
    localStorage.removeItem('rani_refresh_token');
    localStorage.removeItem('rani_user');
  };

  const getDashboardPath = (role = user?.role) => {
    if (role === ROLES.ADMIN) return '/admin/dashboard';
    if (role === ROLES.VENDOR) return '/vendor/dashboard';
    return '/customer/dashboard';
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        registerCustomer,
        registerVendor,
        logout,
        getDashboardPath,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
