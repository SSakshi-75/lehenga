import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RoleBasedRoute = ({ allowedRoles, children }) => {
  const { user, isAuthenticated, getDashboardPath } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to={getDashboardPath(user?.role)} replace />;
  }

  if (user?.role === 'Vendor' && user?.approvalStatus === 'Pending') {
    return <Navigate to="/vendor-pending-approval" replace />;
  }

  return children;
};

export default RoleBasedRoute;
