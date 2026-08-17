/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { TrustBadges, Footer } from './components/Footer';
import { CartProvider } from './context/CartContext';
import { ChatProvider } from './context/ChatContext';
import { CartDrawer } from './components/CartDrawer';
import { AIChatbot } from './components/AIChatbot';

import { Home } from './pages/Home';
import { Checkout } from './pages/Checkout';
import { ProductDetails } from './pages/ProductDetails';
import { Search } from './pages/Search';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminProducts } from './pages/admin/AdminProducts';
import { AdminLogin } from './pages/admin/AdminLogin';

function Storefront() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<div className="p-8 text-center">Cart (Coming Soon)</div>} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success/:id" element={<div className="p-8 text-center text-emerald-600 font-bold text-xl mt-12 mb-12">Order Placed Successfully!</div>} />
        <Route path="/orders" element={<div className="p-8 text-center">Orders (Coming Soon)</div>} />
        <Route path="/login" element={<div className="p-8 text-center">Login / Signup (Coming Soon)</div>} />
        
        {/* New Pages */}
        <Route path="/upload-prescription" element={<div className="p-8 text-center mt-12 mb-12"><h1 className="text-2xl font-bold text-slate-800">Upload Prescription</h1><p className="mt-4 text-slate-600">Prescription upload module coming soon.</p></div>} />
        <Route path="/order-tracking" element={<div className="p-8 text-center mt-12 mb-12"><h1 className="text-2xl font-bold text-slate-800">Order Tracking</h1><p className="mt-4 text-slate-600">Order tracking portal coming soon.</p></div>} />
        <Route path="/about" element={<div className="p-8 text-center mt-12 mb-12"><h1 className="text-2xl font-bold text-slate-800">About GuptaMeds</h1><p className="mt-4 text-slate-600">Information about Gupta Medical Store coming soon.</p></div>} />
        <Route path="/contact" element={<div className="p-8 text-center mt-12 mb-12"><h1 className="text-2xl font-bold text-slate-800">Contact Us</h1><p className="mt-4 text-slate-600">Contact details coming soon.</p></div>} />
      </Routes>
      <TrustBadges />
      <Footer />
      <CartDrawer />
      <AIChatbot />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ChatProvider>
        <CartProvider>
          <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-emerald-200 selection:text-emerald-900">
            <Routes>
              <Route path="/*" element={<Storefront />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminProducts />} />
                <Route path="login" element={<AdminLogin />} />
              </Route>
            </Routes>
          </div>
        </CartProvider>
      </ChatProvider>
    </BrowserRouter>
  );
}
