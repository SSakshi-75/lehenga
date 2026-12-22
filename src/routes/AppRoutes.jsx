import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import PublicLayout from '../layouts/PublicLayout';
import CustomerLayout from '../layouts/CustomerLayout';
import VendorLayout from '../layouts/VendorLayout';
import AdminLayout from '../layouts/AdminLayout';
import RoleBasedRoute from './RoleBasedRoute';

// Public Pages
import HomePage from '../pages/public/Home/HomePage';
import CollectionsPage from '../pages/public/Collections/CollectionsPage';
import LehengaDetailsPage from '../pages/public/LehengaDetails/LehengaDetailsPage';
import AboutPage from '../pages/public/About/AboutPage';
import ContactPage from '../pages/public/Contact/ContactPage';

// Auth Pages
import LoginPage from '../pages/auth/Login/LoginPage';
import RegisterPage from '../pages/auth/Register/RegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPassword/ForgotPasswordPage';
import ResetPasswordPage from '../pages/auth/ResetPassword/ResetPasswordPage';
import VendorPendingApprovalPage from '../pages/auth/Register/VendorPendingApprovalPage';

// Customer Panel
import CustomerDashboard from '../pages/customer/Dashboard/CustomerDashboard';
import CustomerBookingsPage from '../pages/customer/MyBookings/CustomerBookingsPage';
import CustomerWishlistPage from '../pages/customer/Wishlist/CustomerWishlistPage';
import CustomerProfilePage from '../pages/customer/Profile/CustomerProfilePage';
import CustomerAddressesPage from '../pages/customer/Addresses/CustomerAddressesPage';
import CustomerPaymentsPage from '../pages/customer/Payments/CustomerPaymentsPage';
import CustomerNotificationsPage from '../pages/customer/Notifications/CustomerNotificationsPage';
import CustomerReviewsPage from '../pages/customer/Reviews/CustomerReviewsPage';

// Vendor Panel
import VendorDashboard from '../pages/vendor/Dashboard/VendorDashboard';
import VendorLehengaManagementPage from '../pages/vendor/LehengaManagement/VendorLehengaManagementPage';
import VendorAddLehengaPage from '../pages/vendor/AddLehenga/VendorAddLehengaPage';
import {
  VendorProfilePage,
  VendorCategoriesPage,
  VendorInventoryPage,
  VendorBookingsPage,
  VendorReturnsPage,
  VendorDamageReportsPage,
  VendorBankAccountsPage,
  VendorEarningsPage,
  VendorPayoutsPage,
  VendorReviewsPage,
} from '../pages/vendor/VendorModules';

// Admin Panel
import AdminDashboard from '../pages/admin/Dashboard/AdminDashboard';
import AdminVendorApprovalsPage from '../pages/admin/VendorApprovals/AdminVendorApprovalsPage';
import AdminLehengaManagementPage from '../pages/admin/LehengaManagement/AdminLehengaManagementPage';
import AdminCouponManagementPage from '../pages/admin/CouponManagement/AdminCouponManagementPage';
import {
  AdminUsersPage,
  AdminVendorsPage,
  AdminCatalogMastersPage,
  AdminBookingsPage,
  AdminPaymentsPage,
  AdminRefundsPage,
  AdminReturnsDamagePage,
  AdminCommissionsPage,
  AdminPayoutsPage,
  AdminReviewsPage,
  AdminReportsPage,
  AdminAuditLogsPage,
  AdminSettingsPage,
} from '../pages/admin/AdminModules';

import { ROLES } from '../utils/formatters';

const AppRoutes = () => (
  <Routes>
    {/* Public Storefront */}
    <Route element={<PublicLayout />}>
      <Route path="/" element={<HomePage />} />
      <Route path="/collections" element={<CollectionsPage />} />
      <Route path="/lehenga/:id" element={<LehengaDetailsPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
    </Route>

    {/* Auth Routes */}
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
    <Route path="/reset-password" element={<ResetPasswordPage />} />
    <Route path="/vendor-pending-approval" element={<VendorPendingApprovalPage />} />

    {/* Customer Panel */}
    <Route
      path="/customer"
      element={
        <RoleBasedRoute allowedRoles={[ROLES.CUSTOMER]}>
          <CustomerLayout />
        </RoleBasedRoute>
      }
    >
      <Route index element={<Navigate to="dashboard" replace />} />
      <Route path="dashboard" element={<CustomerDashboard />} />
      <Route path="profile" element={<CustomerProfilePage />} />
      <Route path="addresses" element={<CustomerAddressesPage />} />
      <Route path="bookings" element={<CustomerBookingsPage />} />
      <Route path="wishlist" element={<CustomerWishlistPage />} />
      <Route path="payments" element={<CustomerPaymentsPage mode="payments" />} />
      <Route path="security-deposits" element={<CustomerPaymentsPage mode="deposits" />} />
      <Route path="refunds" element={<CustomerPaymentsPage mode="refunds" />} />
      <Route path="notifications" element={<CustomerNotificationsPage />} />
      <Route path="reviews" element={<CustomerReviewsPage />} />
    </Route>

    {/* Vendor Panel */}
    <Route
      path="/vendor"
      element={
        <RoleBasedRoute allowedRoles={[ROLES.VENDOR]}>
          <VendorLayout />
        </RoleBasedRoute>
      }
    >
      <Route index element={<Navigate to="dashboard" replace />} />
      <Route path="dashboard" element={<VendorDashboard />} />
      <Route path="profile" element={<VendorProfilePage />} />
      <Route path="lehengas" element={<VendorLehengaManagementPage />} />
      <Route path="lehengas/add" element={<VendorAddLehengaPage />} />
      <Route path="categories" element={<VendorCategoriesPage />} />
      <Route path="inventory" element={<VendorInventoryPage />} />
      <Route path="bookings" element={<VendorBookingsPage />} />
      <Route path="returns" element={<VendorReturnsPage title="Return Requests" />} />
      <Route path="inspections" element={<VendorReturnsPage title="Return Inspections" />} />
      <Route path="damage-reports" element={<VendorDamageReportsPage />} />
      <Route path="bank-accounts" element={<VendorBankAccountsPage />} />
      <Route path="earnings" element={<VendorEarningsPage />} />
      <Route path="payouts" element={<VendorPayoutsPage />} />
      <Route path="reviews" element={<VendorReviewsPage />} />
    </Route>

    {/* Admin Panel */}
    <Route
      path="/admin"
      element={
        <RoleBasedRoute allowedRoles={[ROLES.ADMIN]}>
          <AdminLayout />
        </RoleBasedRoute>
      }
    >
      <Route index element={<Navigate to="dashboard" replace />} />
      <Route path="dashboard" element={<AdminDashboard />} />
      <Route path="users" element={<AdminUsersPage />} />
      <Route path="vendors" element={<AdminVendorsPage />} />
      <Route path="vendor-approvals" element={<AdminVendorApprovalsPage />} />
      <Route path="lehengas" element={<AdminLehengaManagementPage />} />
      <Route path="categories" element={<AdminCatalogMastersPage />} />
      <Route path="bookings" element={<AdminBookingsPage />} />
      <Route path="payments" element={<AdminPaymentsPage />} />
      <Route path="refunds" element={<AdminRefundsPage />} />
      <Route path="returns" element={<AdminReturnsDamagePage />} />
      <Route path="commissions" element={<AdminCommissionsPage />} />
      <Route path="payouts" element={<AdminPayoutsPage />} />
      <Route path="coupons" element={<AdminCouponManagementPage />} />
      <Route path="reviews" element={<AdminReviewsPage />} />
      <Route path="reports" element={<AdminReportsPage />} />
      <Route path="audit-logs" element={<AdminAuditLogsPage />} />
      <Route path="settings" element={<AdminSettingsPage />} />
    </Route>

    {/* Fallback */}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default AppRoutes;
