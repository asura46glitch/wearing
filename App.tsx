import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Providers
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { WishlistProvider } from './contexts/WishlistContext';

// Layouts
import { Layout } from './components/layout/Layout';

// Pages
import {
  Home, Store, ProductDetail, About, Contact,
  Login, Signup, ResetPassword,
  Cart, Checkout, OrderSuccess, OrderFailure, Wishlist,
  NewArrivals
} from './pages';

import { Dashboard, Orders, Addresses, DashboardLayout, TrackOrder, Refunds, RateAndReview, Settings, OnlineOrderingHelp } from './pages/dashboard';
import { AdminLayout, AdminDashboard, AdminProducts, AdminOrders, AdminCoupons, AdminCustomers, AdminShipping, AdminTax, AdminDeals } from './pages/admin';

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <Toaster
              position="top-right"
              toastOptions={{
                className: 'bg-brand-charcoal text-brand-white border border-brand-mid',
                style: {
                  background: '#1A1A1A',
                  color: '#fff',
                  border: '1px solid #3A3A3A',
                },
              }}
            />
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="store" element={<Store />} />
                <Route path="new-arrivals" element={<NewArrivals />} />
                <Route path="product/:slug" element={<ProductDetail />} />
                <Route path="about" element={<About />} />
                <Route path="contact" element={<Contact />} />
                <Route path="login" element={<Login />} />
                <Route path="signup" element={<Signup />} />
                <Route path="reset-password" element={<ResetPassword />} />
                <Route path="wishlist" element={<Wishlist />} />
                <Route path="cart" element={<Cart />} />
                <Route path="checkout" element={<Checkout />} />
                <Route path="order-success" element={<OrderSuccess />} />
                <Route path="order-failure" element={<OrderFailure />} />

                {/* User Dashboard */}
                <Route path="dashboard" element={<DashboardLayout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="orders" element={<Orders />} />
                  <Route path="addresses" element={<Addresses />} />
                  <Route path="track-order/:id" element={<TrackOrder />} />
                  <Route path="refunds" element={<Refunds />} />
                  <Route path="rate-and-review" element={<RateAndReview />} />
                  <Route path="settings" element={<Settings />} />
                  <Route path="help" element={<OnlineOrderingHelp />} />
                </Route>
              </Route>

              {/* Admin Routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="coupons" element={<AdminCoupons />} />
                <Route path="customers" element={<AdminCustomers />} />
                <Route path="shipping" element={<AdminShipping />} />
                <Route path="tax" element={<AdminTax />} />
                <Route path="deals" element={<AdminDeals />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
