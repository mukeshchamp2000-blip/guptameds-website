import React from 'react';
import { ShieldCheck, Truck, RefreshCcw } from 'lucide-react';

export function TrustBadges() {
  return (
    <div className="bg-white py-8 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          
          <div className="flex items-center gap-4 py-4 md:py-0 md:px-6 justify-center">
            <div className="bg-emerald-50 text-emerald-600 p-3 rounded-full">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">100% Genuine Products</h4>
              <p className="text-xs text-slate-500">Sourced directly from trusted brands</p>
            </div>
          </div>

          <div className="flex items-center gap-4 py-4 md:py-0 md:px-6 justify-center">
            <div className="bg-blue-50 text-blue-600 p-3 rounded-full">
              <Truck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Fast & Safe Delivery</h4>
              <p className="text-xs text-slate-500">Sanitized packaging, quick dispatch</p>
            </div>
          </div>

          <div className="flex items-center gap-4 py-4 md:py-0 md:px-6 justify-center">
            <div className="bg-orange-50 text-orange-600 p-3 rounded-full">
              <RefreshCcw className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Easy Returns</h4>
              <p className="text-xs text-slate-500">Hassle-free return policy</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8 border-b border-slate-800 pb-12">
          
          <div>
            <h4 className="text-white font-bold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <strong className="text-white">Gupta Medical Store</strong>
              </li>
              <li>Surendra Nagar Rd, Surender Nagar,</li>
              <li>Ismailganj, Kamta,</li>
              <li>Lucknow, Uttar Pradesh 226028</li>
              <li className="pt-2">
                <strong className="text-white">Phone:</strong> 09956 617296
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Our Policies</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms and Conditions</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Editorial Policy</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Return Policy</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">IP Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Order Medicines</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Book Lab Tests</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Consult a Doctor</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Ayurveda Articles</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Care Plan</a></li>
            </ul>
          </div>
          
          <div>
             <h4 className="text-white font-bold mb-4">Connect</h4>
             <p className="text-sm text-slate-400 mb-4">Stay updated on our latest health articles and offers.</p>
             <div className="flex border border-slate-700 rounded-lg overflow-hidden">
               <input type="email" placeholder="Enter your email" className="w-full bg-slate-800 text-sm px-3 py-2 outline-none text-white placeholder-slate-500" />
               <button className="bg-emerald-600 text-white px-4 font-medium text-sm hover:bg-emerald-500 transition-colors">Subscribe</button>
             </div>
          </div>

        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>© 2024 GuptaMeds. All rights reserved. In compliance with Drugs and Cosmetics Act, 1940 and Drugs and Cosmetics Rules, 1945.</p>
          <div className="mt-4 md:mt-0">
             <span className="font-bold text-slate-400">GuptaMeds</span> - India's trusted online pharmacy & healthcare platform.
          </div>
        </div>
      </div>
    </footer>
  );
}
