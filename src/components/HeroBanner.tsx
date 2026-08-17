import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function HeroBanner() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-2 rounded-2xl overflow-hidden relative min-h-[280px] bg-slate-900"
        >
          <img 
            src="https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&w=1200&q=80" 
            alt="Healthcare professionals" 
            className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-transparent"></div>
          
          <div className="relative h-full flex flex-col justify-center p-8 sm:p-10 max-w-md">
            <span className="inline-block px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full mb-4 w-max uppercase tracking-wide">
              Limited Time Offer
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
              Your Health, <br />
              <span className="text-emerald-300">Delivered Safely.</span>
            </h1>
            <p className="text-slate-200 mb-8 text-sm sm:text-base">
              Get up to 25% off on all prescription medicines and healthcare products. Free delivery on orders above ₹500.
            </p>
            <button className="bg-white text-emerald-900 hover:bg-slate-50 font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 w-max transition-transform active:scale-95 shadow-lg">
              Order Medicines Now
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Secondary Banners */}
        <div className="flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex-1 rounded-2xl p-6 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 relative overflow-hidden flex flex-col justify-center group cursor-pointer"
          >
            <div className="relative z-10">
              <h3 className="text-lg font-bold text-blue-900 mb-1">Comprehensive Health Checkup</h3>
              <p className="text-sm text-blue-700 mb-3">60+ Tests including CBC, Lipid, Thyroid</p>
              <div className="flex items-end gap-2">
                <span className="text-xl font-bold text-blue-900">₹999</span>
                <span className="text-sm text-blue-500 line-through mb-0.5">₹2499</span>
              </div>
            </div>
            <div className="absolute right-[-20px] bottom-[-20px] opacity-20 group-hover:scale-110 transition-transform duration-500">
               <img src="https://cdn-icons-png.flaticon.com/512/2865/2865588.png" className="w-32 h-32" alt="Lab Test" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex-1 rounded-2xl p-6 bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 relative overflow-hidden flex flex-col justify-center group cursor-pointer"
          >
            <div className="relative z-10">
              <h3 className="text-lg font-bold text-orange-900 mb-1">Consult Specialists Online</h3>
              <p className="text-sm text-orange-700 mb-3">Video consultations starting at ₹299</p>
              <span className="text-sm font-semibold text-orange-700 group-hover:text-orange-900 flex items-center gap-1 transition-colors">
                Book Now <ArrowRight className="w-4 h-4" />
              </span>
            </div>
             <div className="absolute right-[-20px] bottom-[-10px] opacity-20 group-hover:scale-110 transition-transform duration-500">
               <img src="https://cdn-icons-png.flaticon.com/512/3063/3063206.png" className="w-32 h-32" alt="Doctor" />
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
