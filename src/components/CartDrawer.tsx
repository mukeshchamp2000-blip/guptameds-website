import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, ShoppingBag, Trash2, RefreshCw, AlertCircle, Info, Truck } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import { useCart } from '../context/CartContext';


export function CartDrawer() {
  const { items, isDrawerOpen, toggleDrawer, updateQuantity, removeFromCart, toggleAutoRefill, cartTotal } = useCart();
  const [distanceKm, setDistanceKm] = useState(3);

  const getDeliveryCharge = (km: number) => {
    if (km <= 2) return 0;
    if (km <= 5) return 30;
    if (km <= 10) return 50;
    if (km <= 15) return 80;
    if (km <= 20) return 120;
    if (km <= 25) return 180;
    if (km <= 30) return 250;
    if (km <= 40) return 350;
    if (km <= 50) return 500;
    return -1; // Not available
  };

  const deliveryCharge = getDeliveryCharge(distanceKm);
  const isDeliveryAvailable = deliveryCharge !== -1;
  const isMinOrderMet = cartTotal >= 999;
  const totalPayable = cartTotal + (isDeliveryAvailable ? deliveryCharge : 0);
  
  const hasPrescriptionItems = items.some(item => item.product.prescription_required);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const navigate = useNavigate();

  const handleCheckout = async () => {
    setCheckoutError(null);
    setIsCheckingOut(true);
    try {
      toggleDrawer();
      navigate('/checkout');
    } catch (error) {
      setCheckoutError("Failed to proceed to checkout");
      console.error(error);
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleDrawer}
            className="fixed inset-0 bg-slate-900/50 z-[100] backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-200">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                Your Cart
              </h2>
              <button
                onClick={toggleDrawer}
                className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 hide-scrollbar">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4">
                  <div className="bg-slate-100 p-6 rounded-full mb-2">
                    <ShoppingBag className="w-12 h-12 text-slate-300" />
                  </div>
                  <p className="text-lg font-medium text-slate-700">Your cart is empty</p>
                  <button
                    onClick={toggleDrawer}
                    className="text-emerald-600 font-bold hover:underline"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li key={item.product.id} className="flex gap-4 p-3 bg-slate-50 rounded-xl border border-slate-200">
                      <div className="w-20 h-20 bg-white rounded-lg p-2 border border-slate-100 flex-shrink-0">
                        <img src={item.product.image_url || undefined} alt={item.product.medicine_name} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-sm font-medium text-slate-900 line-clamp-2 leading-tight mb-1">
                            {item.product.medicine_name}
                          </h3>
                          <p className="text-xs text-slate-500">{(item.product.brand_name || item.product.manufacturer)}</p>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="font-bold text-slate-900">₹{item.batch.selling_price}</div>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center bg-white border border-slate-200 rounded-lg overflow-hidden">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="p-1 hover:bg-slate-100 text-slate-600 transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="p-1 hover:bg-slate-100 text-slate-600 transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <RefreshCw className={`w-3.5 h-3.5 ${item.autoRefill ? 'text-emerald-600' : 'text-slate-400'}`} />
                            <span className="text-xs font-medium text-slate-600">Auto-Refill (Monthly)</span>
                          </div>
                          <button 
                            onClick={() => toggleAutoRefill(item.product.id)}
                            className={`w-8 h-4 rounded-full relative transition-colors ${item.autoRefill ? 'bg-emerald-500' : 'bg-slate-300'}`}
                          >
                            <div 
                              className="w-3 h-3 bg-white rounded-full absolute top-0.5 transition-transform" 
                              style={{ transform: item.autoRefill ? 'translateX(18px)' : 'translateX(2px)' }} 
                            />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-slate-200 p-4 bg-slate-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] text-sm">
                
                <div className="mb-4 bg-white p-3 rounded-lg border border-slate-200">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-slate-600 font-medium flex items-center gap-1.5">
                      <Truck className="w-4 h-4 text-emerald-600" />
                      Delivery Distance
                    </label>
                    <span className="font-bold text-emerald-600">{distanceKm} KM</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="60" 
                    value={distanceKm} 
                    onChange={(e) => setDistanceKm(Number(e.target.value))}
                    className="w-full accent-emerald-600"
                  />
                  {!isDeliveryAvailable && (
                    <div className="text-red-500 text-xs mt-1 font-medium flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Delivery not available beyond 50 KM.
                    </div>
                  )}
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Order Value</span>
                    <span className="font-medium text-slate-900">₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Delivery Charge</span>
                    <span className="font-medium text-slate-900">
                      {!isDeliveryAvailable ? '-' : deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-4 pt-3 border-t border-slate-200">
                  <span className="text-slate-900 font-bold">Total Payable</span>
                  <span className="text-xl font-bold text-emerald-700">
                    {!isDeliveryAvailable ? '-' : `₹${totalPayable}`}
                  </span>
                </div>

                {hasPrescriptionItems && (
                  <div className="mb-3 bg-blue-50 border border-blue-200 text-blue-800 p-2.5 rounded-lg text-xs flex gap-2 items-start">
                    <Info className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>Your cart contains prescription medicines. You will need to upload a valid prescription during checkout.</p>
                  </div>
                )}

                {!isMinOrderMet && (
                  <div className="mb-3 bg-orange-50 border border-orange-200 text-orange-800 p-2.5 rounded-lg text-xs flex gap-2 items-start">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>Minimum order value is ₹999. Add items worth ₹{(999 - cartTotal).toFixed(2)} more to proceed.</p>
                  </div>
                )}

                {checkoutError && (
                  <div className="mb-3 bg-red-50 border border-red-200 text-red-800 p-2.5 rounded-lg text-xs flex gap-2 items-start">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>{checkoutError}</p>
                  </div>
                )}
                <button 
                  onClick={handleCheckout}
                  disabled={!isMinOrderMet || !isDeliveryAvailable || isCheckingOut}
                  className={`w-full font-bold py-3.5 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2 ${
                    !isMinOrderMet || !isDeliveryAvailable
                      ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white active:scale-95'
                  }`}
                >
                  <ShoppingBag className="w-5 h-5" />
                  {isCheckingOut ? 'Validating...' : 'Proceed to Checkout'}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
