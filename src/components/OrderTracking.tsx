import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Package, Search, CheckCircle2, Clock, Truck, Home, Calendar, RefreshCw } from 'lucide-react';
import { useCart } from '../context/CartContext';

type OrderStatus = 'PLACED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED';

interface TrackingData {
  id: string;
  status: OrderStatus;
  date: string;
  expectedDelivery: string;
  items: number;
}

const mockOrders: Record<string, TrackingData> = {
  'ORD-12345': {
    id: 'ORD-12345',
    status: 'SHIPPED',
    date: '2023-10-25',
    expectedDelivery: '2023-10-28',
    items: 3,
  },
  'ORD-98765': {
    id: 'ORD-98765',
    status: 'DELIVERED',
    date: '2023-10-20',
    expectedDelivery: '2023-10-22',
    items: 1,
  },
  'ORD-55555': {
    id: 'ORD-55555',
    status: 'PROCESSING',
    date: '2023-10-27',
    expectedDelivery: '2023-10-30',
    items: 5,
  }
};

const stages = [
  { id: 'PLACED', label: 'Order Placed', icon: Clock },
  { id: 'PROCESSING', label: 'Processing', icon: Package },
  { id: 'SHIPPED', label: 'Out for Delivery', icon: Truck },
  { id: 'DELIVERED', label: 'Delivered', icon: Home },
];

export function OrderTracking() {
  const [orderId, setOrderId] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<TrackingData | 'NOT_FOUND' | null>(null);
  const { items, toggleAutoRefill } = useCart();
  
  const autoRefillItems = items.filter(item => item.autoRefill);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;

    setIsSearching(true);
    setResult(null);

    try {
      const res = await fetch(`/api/orders/${orderId.trim().toUpperCase()}`);
      if (!res.ok) {
        setResult('NOT_FOUND');
      } else {
        const data = await res.json();
        setResult(data);
      }
    } catch (error) {
      console.error(error);
      setResult('NOT_FOUND');
    } finally {
      setIsSearching(false);
    }
  };

  const getStageIndex = (status: OrderStatus) => {
    return stages.findIndex(s => s.id === status);
  };

  return (
    <section className="bg-emerald-900 py-12 border-t border-emerald-950 text-white mt-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2 flex items-center justify-center gap-2">
            <Package className="w-6 h-6 text-emerald-400" />
            Track Your Order
          </h2>
          <p className="text-emerald-200 text-sm">Enter your Order ID to see real-time delivery status</p>
        </div>

        <form onSubmit={handleSearch} className="max-w-xl mx-auto relative mb-8">
          <input
            type="text"
            placeholder="e.g. ORD-12345"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            className="w-full bg-white/10 border border-emerald-700 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 rounded-xl py-4 pl-6 pr-14 text-white placeholder:text-emerald-400/50 outline-none transition-all shadow-inner"
          />
          <button 
            type="submit"
            disabled={isSearching}
            className="absolute right-2 top-2 bottom-2 bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-700 disabled:text-emerald-900 text-white p-3 rounded-lg transition-colors"
          >
            {isSearching ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Search className="w-5 h-5" />
            )}
          </button>
        </form>

        <AnimatePresence mode="wait">
          {result === 'NOT_FOUND' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-red-500/10 border border-red-500/20 text-red-200 p-4 rounded-xl text-center max-w-xl mx-auto"
            >
              Order not found. Please check your Order ID and try again.
            </motion.div>
          )}

          {result && result !== 'NOT_FOUND' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white text-slate-900 rounded-2xl p-6 md:p-8 shadow-xl max-w-3xl mx-auto"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 border-b border-slate-100 pb-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Order {result.id}</h3>
                  <p className="text-sm text-slate-500 mt-1">Placed on {new Date(result.date).toLocaleDateString()}</p>
                </div>
                <div className="text-left md:text-right">
                  <p className="text-sm text-slate-500">Expected Delivery</p>
                  <p className="font-bold text-emerald-600">{new Date(result.expectedDelivery).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Progress Timeline */}
              <div className="relative pt-4 pb-8">
                {/* Connecting Line Background */}
                <div className="absolute top-10 left-0 w-full h-1 bg-slate-100 rounded-full" />
                
                {/* Connecting Line Progress */}
                <div 
                  className="absolute top-10 left-0 h-1 bg-emerald-500 rounded-full transition-all duration-1000"
                  style={{ width: `${(getStageIndex(result.status) / (stages.length - 1)) * 100}%` }}
                />

                <div className="relative flex justify-between">
                  {stages.map((stage, index) => {
                    const isCompleted = index <= getStageIndex(result.status);
                    const isCurrent = index === getStageIndex(result.status);
                    const Icon = stage.icon;

                    return (
                      <div key={stage.id} className="flex flex-col items-center relative z-10 w-24">
                        <div 
                          className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-colors duration-500 shadow-sm border-4 border-white ${
                            isCompleted ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'
                          } ${isCurrent ? 'ring-4 ring-emerald-100' : ''}`}
                        >
                          {isCompleted && !isCurrent ? (
                            <CheckCircle2 className="w-5 h-5" />
                          ) : (
                            <Icon className="w-5 h-5" />
                          )}
                        </div>
                        <span className={`text-xs font-bold text-center ${isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>
                          {stage.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Upcoming Scheduled Refills */}
        {autoRefillItems.length > 0 && (
          <div className="mt-16 max-w-3xl mx-auto">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <RefreshCw className="w-6 h-6 text-emerald-400" />
              Upcoming Scheduled Refills
            </h3>
            <div className="bg-white rounded-2xl p-6 shadow-xl text-slate-900 border border-emerald-100">
              <div className="space-y-4">
                {autoRefillItems.map(item => {
                  // Mock next delivery date to be 30 days from now
                  const nextDelivery = new Date();
                  nextDelivery.setDate(nextDelivery.getDate() + 30);
                  
                  return (
                    <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-white rounded-lg p-1.5 border border-slate-100 flex-shrink-0">
                          <img src={item.image || undefined} alt={item.name} className="w-full h-full object-contain" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                          <p className="text-xs text-slate-500 mb-2">Qty: {item.quantity}</p>
                          <div className="flex items-center gap-1 text-xs font-bold text-emerald-600">
                            <Calendar className="w-3.5 h-3.5" />
                            Next Refill: {nextDelivery.toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-start sm:items-end gap-2 border-t sm:border-t-0 border-slate-200 pt-3 sm:pt-0">
                        <div className="font-bold text-slate-900">₹{item.price * item.quantity}</div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-slate-500">Auto-Refill</span>
                          <button 
                            onClick={() => toggleAutoRefill(item.id)}
                            className="w-8 h-4 rounded-full relative transition-colors bg-emerald-500"
                          >
                            <div className="w-3 h-3 bg-white rounded-full absolute top-0.5 transition-transform translate-x-[18px]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
