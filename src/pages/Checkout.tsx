import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export function Checkout() {
  const { items, cartTotal, clearCart } = useCart();
  const [address, setAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      // Send a request to the backend with standard JWT header if present
      const token = localStorage.getItem('supabase.auth.token') || ''; // Placeholder, you should get the real token
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          items,
          address,
          paymentMethod: 'COD'
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Checkout failed');
      }

      clearCart();
      navigate(`/order-success/${data.order.order_number}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return <div className="p-8 text-center">Your cart is empty.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6 mt-12 mb-12 bg-white rounded-xl shadow-sm border border-slate-200">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      
      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg">
          {error}
        </div>
      )}

      <form onSubmit={handleCheckout} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Delivery Address</label>
          <textarea
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
            rows={4}
            placeholder="Enter your full address..."
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Payment Method</label>
          <div className="p-4 border border-emerald-500 bg-emerald-50 rounded-lg flex items-center justify-between">
            <span className="font-medium text-emerald-800">Cash on Delivery (COD)</span>
            <span className="text-sm bg-emerald-200 text-emerald-800 px-2 py-1 rounded-md">Selected</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Only COD is supported at this time.</p>
        </div>

        <div className="border-t border-slate-200 pt-6">
          <div className="flex justify-between items-center mb-4">
            <span className="font-bold text-slate-700">Total Payable</span>
            <span className="text-xl font-bold text-emerald-600">₹{cartTotal + 50}</span>
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-3 rounded-lg font-bold text-white transition-colors ${
              isSubmitting ? 'bg-slate-400' : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            {isSubmitting ? 'Processing...' : 'Place Order'}
          </button>
        </div>
      </form>
    </div>
  );
}
