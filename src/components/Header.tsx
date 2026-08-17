import React, { useState } from 'react';
import { ShoppingCart, User, Phone, Heart, ChevronDown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { GlobalSearch } from './GlobalSearch';
import { useCart } from '../context/CartContext';

export function Header() {
  const { itemCount, toggleDrawer } = useCart();
  const [isMedicinesOpen, setIsMedicinesOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 shadow-sm">
      {/* Top utility bar */}
      <div className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs font-medium py-1.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <Link to="/about" className="hover:text-emerald-600 cursor-pointer transition-colors">About GuptaMeds</Link>
            <Link to="/contact" className="hover:text-emerald-600 cursor-pointer transition-colors">Contact</Link>
            <Link to="/admin" className="hover:text-emerald-600 cursor-pointer transition-colors font-bold">Admin Panel</Link>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center gap-1 hover:text-emerald-600 cursor-pointer transition-colors">
              <Phone className="w-3 h-3" />
              <span>09956 617296</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-6">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="bg-emerald-600 text-white p-1.5 rounded-lg">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">GuptaMeds</span>
              <span className="block text-[10px] text-emerald-600 font-bold uppercase tracking-wider -mt-1">India's Trusted</span>
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <GlobalSearch />

          {/* Actions */}
          <div className="flex items-center space-x-6 shrink-0">
            <Link to="/login" className="flex flex-col items-center cursor-pointer text-slate-600 hover:text-emerald-600 transition-colors">
              <User className="w-5 h-5 mb-0.5" />
              <span className="text-xs font-medium">Login/Signup</span>
            </Link>
            <div 
              className="relative flex flex-col items-center cursor-pointer text-slate-600 hover:text-emerald-600 transition-colors"
              onClick={toggleDrawer}
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5 mb-0.5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[16px] text-center">
                    {itemCount}
                  </span>
                )}
              </div>
              <span className="text-xs font-medium">Cart</span>
            </div>
          </div>
        </div>
        
        {/* Search Bar - Mobile */}
        <GlobalSearch isMobile={true} />
      </div>

      {/* Navigation Menu */}
      <nav className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex items-center space-x-8 py-3 text-sm font-medium text-slate-700">
            <li>
              <Link to="/" className="hover:text-emerald-600 transition-colors">Home</Link>
            </li>
            
            {/* Medicines Dropdown */}
            <li 
              className="relative group"
              onMouseEnter={() => setIsMedicinesOpen(true)}
              onMouseLeave={() => setIsMedicinesOpen(false)}
            >
              <div 
                className="flex items-center gap-1 hover:text-emerald-600 cursor-pointer transition-colors py-1"
                onClick={() => navigate('/search')}
              >
                Medicines <ChevronDown className="w-4 h-4" />
              </div>
              
              {isMedicinesOpen && (
                <div className="absolute top-full left-0 w-56 bg-white shadow-lg border border-slate-100 rounded-b-lg py-2 z-50">
                  <Link to="/search" className="block px-4 py-2 hover:bg-slate-50 hover:text-emerald-600">All Medicines</Link>
                  <Link to="/search?q=Pain Relief" className="block px-4 py-2 hover:bg-slate-50 hover:text-emerald-600">Pain Relief</Link>
                  <Link to="/search?q=Fever & Cold" className="block px-4 py-2 hover:bg-slate-50 hover:text-emerald-600">Fever & Cold</Link>
                  <Link to="/search?q=Diabetes" className="block px-4 py-2 hover:bg-slate-50 hover:text-emerald-600">Diabetes</Link>
                  <Link to="/search?q=Vitamins & Supplements" className="block px-4 py-2 hover:bg-slate-50 hover:text-emerald-600">Vitamins & Supplements</Link>
                  <Link to="/search?q=Digestive Care" className="block px-4 py-2 hover:bg-slate-50 hover:text-emerald-600">Digestive Care</Link>
                  <Link to="/search?q=Personal Care" className="block px-4 py-2 hover:bg-slate-50 hover:text-emerald-600">Personal Care</Link>
                </div>
              )}
            </li>

            <li>
              <Link to="/upload-prescription" className="hover:text-emerald-600 transition-colors">Upload Prescription</Link>
            </li>
            <li>
              <Link to="/order-tracking" className="hover:text-emerald-600 transition-colors">Order Tracking</Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
