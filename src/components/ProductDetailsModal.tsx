import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, ShoppingCart, TrendingDown, MessageSquare, AlertCircle, CheckCircle, Info } from 'lucide-react';
import { Product } from '../types';
import { PriceTrendChart } from './PriceTrendChart';
import { useCart } from '../context/CartContext';
import { useChat } from '../context/ChatContext';

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDetailsModal({ product, onClose }: ProductDetailsModalProps) {
  const { addToCart } = useCart();
  const { openChat } = useChat();
  const [selectedDosage, setSelectedDosage] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'overview' | 'safety' | 'details'>('overview');

  if (!product) return null;

  const handleAddToCart = () => {
    if (product.dosages && product.dosages.length > 0) {
      const dosage = selectedDosage || product.dosages[0];
      const productWithDosage = {
        ...product,
        id: `${product.id}-${dosage}`,
        name: `${product.name} (${dosage})`
      };
      addToCart(productWithDosage);
    } else {
      addToCart(product);
    }
    onClose();
  };

  const handleAskPharmacist = () => {
    openChat(`I have a question about ${product.name}.`);
    onClose();
  };

  const med = product.medicineRecord;
  const inv = product.inventoryRecord;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-slate-900/40 z-[110] backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl shadow-xl w-full max-w-5xl overflow-hidden flex flex-col relative max-h-[90vh]"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-slate-100 p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors z-[120]"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col md:flex-row h-full overflow-hidden">
            {/* Left Side: Product Image & Basic Details */}
            <div className="w-full md:w-2/5 p-6 md:p-8 bg-slate-50 flex flex-col border-r border-slate-100 overflow-y-auto">
              <div className="w-full aspect-square mb-6 relative bg-white rounded-xl border border-slate-100 flex items-center justify-center p-4">
                {product.discount && (
                  <div className="absolute top-4 left-0 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-r-md z-10">
                    {product.discount} OFF
                  </div>
                )}
                <img 
                  src={product.image || undefined} 
                  alt={product.name} 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="w-full text-left">
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1 block">
                  {product.brand}
                </span>
                <h2 className="text-xl font-bold text-slate-900 mb-2 leading-tight">
                  {product.name}
                </h2>
                
                {med?.generic_name && (
                  <p className="text-sm text-slate-500 mb-3 font-medium">
                    {med.generic_name}
                  </p>
                )}

                <div className="flex flex-wrap gap-2 mb-4">
                  <div className="flex items-center bg-emerald-100 text-emerald-800 px-2 py-1 rounded text-xs font-bold">
                    <span>{product.rating}</span>
                    <Star className="w-3 h-3 ml-1 fill-current" />
                  </div>
                  <span className="text-sm text-slate-500">{product.reviews} reviews</span>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.prescriptionRequired && (
                    <span className="text-sm font-bold text-blue-600 bg-blue-50 border border-blue-200 px-2 py-1 rounded inline-flex items-center gap-1">
                      <Info className="w-4 h-4" />
                      Prescription Required
                    </span>
                  )}
                  {product.stockCount === 0 ? (
                    <span className="text-sm font-bold text-red-500 bg-red-50 px-2 py-1 rounded inline-block">Out of Stock</span>
                  ) : product.stockCount <= 5 ? (
                    <span className="text-sm font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded inline-block">Only {product.stockCount} left</span>
                  ) : (
                    <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded inline-block">In Stock</span>
                  )}
                  {med?.pack_size && (
                    <span className="text-sm font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded inline-block">
                      Pack: {med.pack_size}
                    </span>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-200 mt-4">
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-bold text-slate-900">₹{product.price}</span>
                  </div>
                  {product.originalPrice && (
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm text-slate-400 line-through">MRP ₹{product.originalPrice}</span>
                      <span className="text-xs font-bold text-emerald-600">{product.discount} OFF</span>
                    </div>
                  )}
                  
                  {product.dosages && product.dosages.length > 0 && (
                    <div className="mt-4 mb-4">
                      <h3 className="text-sm font-bold text-slate-900 mb-2">Select Dosage</h3>
                      <div className="flex flex-wrap gap-2">
                        {product.dosages.map(dosage => (
                          <button
                            key={dosage}
                            onClick={() => setSelectedDosage(dosage)}
                            className={`px-4 py-2 border rounded-lg text-sm transition-colors ${
                              (selectedDosage || product.dosages![0]) === dosage 
                                ? 'border-emerald-600 bg-emerald-50 text-emerald-700 font-bold' 
                                : 'border-slate-200 text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            {dosage}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <button 
                    onClick={handleAddToCart}
                    disabled={product.stockCount === 0}
                    className={`w-full mt-4 flex justify-center items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
                      product.stockCount === 0
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white active:scale-95 shadow-md hover:shadow-lg'
                    }`}
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <button
                    onClick={handleAskPharmacist}
                    className="w-full mt-3 flex justify-center items-center gap-2 text-sm font-bold text-emerald-600 hover:text-emerald-700 hover:underline transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Ask a Pharmacist about this product
                  </button>
                </div>
              </div>
            </div>

            {/* Right Side: Detailed Info Tabs */}
            <div className="w-full md:w-3/5 flex flex-col h-full bg-white">
              <div className="flex border-b border-slate-200 overflow-x-auto shrink-0 sticky top-0 bg-white z-10">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-6 py-4 text-sm font-bold whitespace-nowrap transition-colors border-b-2 ${
                    activeTab === 'overview' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('safety')}
                  className={`px-6 py-4 text-sm font-bold whitespace-nowrap transition-colors border-b-2 ${
                    activeTab === 'safety' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  Safety & Warnings
                </button>
                <button
                  onClick={() => setActiveTab('details')}
                  className={`px-6 py-4 text-sm font-bold whitespace-nowrap transition-colors border-b-2 ${
                    activeTab === 'details' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  More Details
                </button>
              </div>

              <div className="p-6 md:p-8 overflow-y-auto flex-1 text-sm text-slate-700">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    {med?.description && (
                      <section>
                        <h3 className="font-bold text-slate-900 mb-2">Description</h3>
                        <p className="leading-relaxed">{med.description}</p>
                      </section>
                    )}
                    {med?.uses && med.uses.length > 0 && (
                      <section>
                        <h3 className="font-bold text-slate-900 mb-2">Uses</h3>
                        <ul className="list-disc pl-5 space-y-1">
                          {med.uses.map((use: string, i: number) => <li key={i}>{use}</li>)}
                        </ul>
                      </section>
                    )}
                    {med?.benefits && med.benefits.length > 0 && (
                      <section>
                        <h3 className="font-bold text-slate-900 mb-2">Benefits</h3>
                        <ul className="list-disc pl-5 space-y-1">
                          {med.benefits.map((benefit: string, i: number) => <li key={i}>{benefit}</li>)}
                        </ul>
                      </section>
                    )}
                    {med?.dosage && (
                      <section>
                        <h3 className="font-bold text-slate-900 mb-2">Dosage Instructions</h3>
                        <p className="leading-relaxed">{med.dosage}</p>
                      </section>
                    )}
                    {!med && (
                      <section>
                        <p>Detailed information not available.</p>
                      </section>
                    )}
                  </div>
                )}

                {activeTab === 'safety' && (
                  <div className="space-y-6">
                    {med?.side_effects && med.side_effects.length > 0 && (
                      <section>
                        <h3 className="font-bold text-slate-900 mb-2 text-orange-700 flex items-center gap-2">
                          <AlertCircle className="w-4 h-4" />
                          Common Side Effects
                        </h3>
                        <ul className="list-disc pl-5 space-y-1">
                          {med.side_effects.map((effect: string, i: number) => <li key={i}>{effect}</li>)}
                        </ul>
                      </section>
                    )}
                    {med?.warnings && med.warnings.length > 0 && (
                      <section>
                        <h3 className="font-bold text-slate-900 mb-2 text-red-700 flex items-center gap-2">
                          <AlertCircle className="w-4 h-4" />
                          Warnings
                        </h3>
                        <ul className="list-disc pl-5 space-y-1">
                          {med.warnings.map((warning: string, i: number) => <li key={i}>{warning}</li>)}
                        </ul>
                      </section>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {med?.pregnancy && (
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                          <h4 className="font-bold text-slate-900 mb-1">Pregnancy</h4>
                          <p className="text-xs">{med.pregnancy}</p>
                        </div>
                      )}
                      {med?.breastfeeding && (
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                          <h4 className="font-bold text-slate-900 mb-1">Breastfeeding</h4>
                          <p className="text-xs">{med.breastfeeding}</p>
                        </div>
                      )}
                      {med?.kidney_warning && (
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                          <h4 className="font-bold text-slate-900 mb-1">Kidney</h4>
                          <p className="text-xs">{med.kidney_warning}</p>
                        </div>
                      )}
                      {med?.liver_warning && (
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                          <h4 className="font-bold text-slate-900 mb-1">Liver</h4>
                          <p className="text-xs">{med.liver_warning}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === 'details' && (
                  <div className="space-y-6">
                    <section>
                      <h3 className="font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Product Information</h3>
                      <div className="grid grid-cols-2 gap-y-3 text-sm">
                        <div className="text-slate-500">Manufacturer</div>
                        <div className="font-medium text-slate-900">{med?.manufacturer || product.brand}</div>
                        
                        <div className="text-slate-500">Salt Composition</div>
                        <div className="font-medium text-slate-900">{med?.salt_composition || '-'}</div>
                        
                        <div className="text-slate-500">Dosage Form</div>
                        <div className="font-medium text-slate-900">{med?.dosage_form || '-'}</div>
                        
                        <div className="text-slate-500">Storage</div>
                        <div className="font-medium text-slate-900">{med?.storage || '-'}</div>
                        
                        {inv?.batch_number && (
                          <>
                            <div className="text-slate-500">Batch Number</div>
                            <div className="font-medium text-slate-900">{inv.batch_number}</div>
                          </>
                        )}
                        {inv?.expiry_date && (
                          <>
                            <div className="text-slate-500">Expiry Date</div>
                            <div className="font-medium text-slate-900">{inv.expiry_date}</div>
                          </>
                        )}
                      </div>
                    </section>
                    
                    {med?.ingredients && med.ingredients.length > 0 && (
                      <section>
                        <h3 className="font-bold text-slate-900 mb-2">Ingredients</h3>
                        <p>{med.ingredients.join(', ')}</p>
                      </section>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
