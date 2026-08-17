import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingCart, ShieldAlert, CheckCircle, Package, ArrowLeft } from 'lucide-react';
import { getProductDetails } from '../services/databaseService';
import { ProductWithBatch } from '../types/database';
import { useCart } from '../context/CartContext';

export function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<ProductWithBatch | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    if (id) {
      getProductDetails(id)
        .then(res => {
          if (res) setData(res);
          else setError('Product not found');
        })
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen pt-24 px-4 max-w-7xl mx-auto animate-pulse">
        <div className="h-8 w-1/4 bg-slate-200 rounded mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="h-96 bg-slate-200 rounded-2xl"></div>
          <div className="space-y-4">
            <div className="h-8 bg-slate-200 rounded w-3/4"></div>
            <div className="h-4 bg-slate-200 rounded w-1/2"></div>
            <div className="h-12 bg-slate-200 rounded w-1/3"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen pt-32 px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">{error || 'Product not found'}</h1>
        <button onClick={() => navigate('/')} className="text-emerald-600 hover:underline">
          Return to Home
        </button>
      </div>
    );
  }

  const { product, batch } = data;
  const isOutOfStock = batch.stock_quantity <= 0;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center text-slate-600 hover:text-emerald-600 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </button>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="bg-slate-50 rounded-3xl p-8 flex items-center justify-center min-h-[400px] border border-slate-100 relative">
            {product.prescription_required && (
              <span className="absolute top-4 left-4 bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full flex items-center border border-amber-200 shadow-sm">
                <ShieldAlert className="w-3 h-3 mr-1" /> Rx Required
              </span>
            )}
            {product.image_url ? (
               <img src={product.image_url} alt={product.medicine_name} className="max-w-full h-auto object-contain drop-shadow-md mix-blend-multiply" />
            ) : (
               <Package className="w-32 h-32 text-slate-200" />
            )}
          </div>

          {/* Details Section */}
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{product.medicine_name}</h1>
            <p className="text-lg text-slate-500 mb-6">{product.brand_name || product.manufacturer}</p>
            
            <div className="flex items-end gap-4 mb-6">
              <span className="text-4xl font-bold text-slate-900">₹{batch.selling_price}</span>
              {batch.discount_percentage > 0 && (
                <>
                  <span className="text-lg text-slate-400 line-through mb-1">MRP ₹{batch.mrp}</span>
                  <span className="text-emerald-600 font-semibold mb-1 bg-emerald-50 px-2 py-0.5 rounded-md text-sm">{batch.discount_percentage}% OFF</span>
                </>
              )}
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between py-3 border-b border-slate-100">
                <span className="text-slate-500">Generic Name</span>
                <span className="font-medium text-slate-900 text-right">{product.generic_name || '-'}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-slate-100">
                <span className="text-slate-500">Salt Composition</span>
                <span className="font-medium text-slate-900 text-right">{product.salt_composition || '-'}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-slate-100">
                <span className="text-slate-500">Pack Size</span>
                <span className="font-medium text-slate-900 text-right">{product.pack_size || '-'}</span>
              </div>
            </div>

            <button
              onClick={() => addToCart(data as any)}
              disabled={isOutOfStock}
              className={`w-full py-4 rounded-xl font-medium text-lg flex items-center justify-center transition-all ${
                isOutOfStock 
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-200'
              }`}
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
            
            {/* Description */}
            {product.description && (
                <div className="mt-12">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">Description</h3>
                    <p className="text-slate-600 leading-relaxed">{product.description}</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
