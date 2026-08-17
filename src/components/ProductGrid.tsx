import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'motion/react';
import { Star, ShoppingCart, Filter } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ProductWithBatch } from '../types/database';
import { ProductDetailsModal } from './ProductDetailsModal';
import { getAvailableProducts } from '../services/databaseService';


export function ProductGrid() {
  const { addToCart } = useCart();
    const [selectedProduct, setSelectedProduct] = useState<ProductWithBatch | null>(null);

  // Filters
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSubcategory, setSelectedSubcategory] = useState('All');
  const [selectedManufacturer, setSelectedManufacturer] = useState('All');
  const [selectedRx, setSelectedRx] = useState('All');
  const [selectedAvailability, setSelectedAvailability] = useState('All');
  const [priceRange, setPriceRange] = useState<number>(5000);

  const [allProducts, setAllProducts] = useState<ProductWithBatch[]>([]);
  useEffect(() => {
    getAvailableProducts().then(products => {
      setAllProducts(products);
    });
  }, []);

  const filterOptions = useMemo(() => {
    return {
      categories: ['All', ...Array.from(new Set(allProducts.map(p => p.product.category).filter(Boolean)))],
      subcategories: ['All', ...Array.from(new Set(allProducts.map(p => p.product.subcategory).filter(Boolean)))],
      manufacturers: ['All', ...Array.from(new Set(allProducts.map(p => p.product.manufacturer).filter(Boolean)))],
      rxStatus: ['All', 'Rx Required', 'OTC'],
      availability: ['All', 'In Stock', 'Out of Stock'],
    };
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    return allProducts.filter(p => {
      const matchCategory = selectedCategory === 'All' || p.product.category === selectedCategory;
      const matchSubcategory = selectedSubcategory === 'All' || p.product.subcategory === selectedSubcategory;
      const matchManufacturer = selectedManufacturer === 'All' || p.product.manufacturer === selectedManufacturer;
      const matchRx = selectedRx === 'All' || (selectedRx === 'Rx Required' ? p.product.prescription_required : !p.product.prescription_required);
      const matchAvailability = selectedAvailability === 'All' || (selectedAvailability === 'In Stock' ? p.batch.stock_quantity > 0 : p.batch.stock_quantity === 0);
      const matchPrice = p.batch.selling_price <= priceRange;

      return matchCategory && matchSubcategory && matchManufacturer && matchRx && matchAvailability && matchPrice;
    });
  }, [selectedCategory, selectedSubcategory, selectedManufacturer, selectedRx, selectedAvailability, priceRange, allProducts]);

  
  const handleAddToCart = (e: React.MouseEvent, product: ProductWithBatch) => {
    e.stopPropagation();
    addToCart(product);
  };
  return (
    <section className="bg-slate-50 py-10 mt-8 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Trending Products</h2>
          <button className="text-emerald-600 font-medium text-sm hover:underline">View All</button>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 sticky top-24 space-y-6 max-h-[calc(100vh-120px)] overflow-y-auto">
              
              <div>
                <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2 text-sm">
                  <Filter className="w-4 h-4" />
                  Categories
                </h3>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg p-2 bg-slate-50 focus:border-emerald-500 outline-none"
                >
                  {filterOptions.categories.map(cat => (
                    <option key={cat as string} value={cat as string}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 mb-3 text-sm">Subcategory</h3>
                <select
                  value={selectedSubcategory}
                  onChange={(e) => setSelectedSubcategory(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg p-2 bg-slate-50 focus:border-emerald-500 outline-none"
                >
                  {filterOptions.subcategories.map(sub => (
                    <option key={sub as string} value={sub as string}>{sub}</option>
                  ))}
                </select>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 mb-3 text-sm">Manufacturer</h3>
                <select
                  value={selectedManufacturer}
                  onChange={(e) => setSelectedManufacturer(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg p-2 bg-slate-50 focus:border-emerald-500 outline-none"
                >
                  {filterOptions.manufacturers.map(mfg => (
                    <option key={mfg as string} value={mfg as string}>{mfg}</option>
                  ))}
                </select>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 mb-3 text-sm">Prescription</h3>
                <select
                  value={selectedRx}
                  onChange={(e) => setSelectedRx(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg p-2 bg-slate-50 focus:border-emerald-500 outline-none"
                >
                  {filterOptions.rxStatus.map(rx => (
                    <option key={rx as string} value={rx as string}>{rx}</option>
                  ))}
                </select>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 mb-3 text-sm">Availability</h3>
                <select
                  value={selectedAvailability}
                  onChange={(e) => setSelectedAvailability(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg p-2 bg-slate-50 focus:border-emerald-500 outline-none"
                >
                  {filterOptions.availability.map(status => (
                    <option key={status as string} value={status as string}>{status}</option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-slate-900 text-sm">Max Price</h3>
                  <span className="text-xs font-bold text-emerald-600">₹{priceRange}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5000"
                  step="50"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
              </div>

            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    onClick={() => setSelectedProduct(product)}
                    className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col hover:shadow-lg transition-shadow relative group cursor-pointer"
                  >
                    {(product.batch.discount_percentage ? `${product.batch.discount_percentage}%` : '') && (
                      <div className="absolute top-4 left-0 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-r-md z-10">
                        {(product.batch.discount_percentage ? `${product.batch.discount_percentage}%` : '')} OFF
                      </div>
                    )}
                    
                    <div className="relative h-40 mb-4 rounded-xl overflow-hidden bg-slate-50 flex items-center justify-center p-4">
                      <img 
                        src={product.product.image_url || undefined} 
                        alt={product.product.medicine_name} 
                        className="max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    
                    <div className="flex-grow">
                      <h3 className="text-sm font-medium text-slate-900 line-clamp-2 mb-1 leading-snug hover:text-emerald-600">
                        {product.product.medicine_name}
                      </h3>
                      <p className="text-xs text-slate-500 mb-1">{(product.product.brand_name || product.product.manufacturer)}</p>
                      {product.product && (
                        <p className="text-[10px] text-slate-400 mb-2 line-clamp-2 leading-tight">
                          {product.product.generic_name || product.product.salt_composition} • {product.product.dosage_form}
                          {product.product.pack_size ? ` • ${product.product.pack_size}` : ''}
                        </p>
                      )}
                      
                      <div className="flex items-center gap-1 mb-3">
                        <div className="flex items-center bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded text-[10px] font-bold">
                          <span>{0}</span>
                          <Star className="w-3 h-3 ml-0.5 fill-current" />
                        </div>
                        <span className="text-xs text-slate-400">({0})</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-2">
                        {product.product.prescription_required && (
                          <span className="text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-200 px-2 py-1 rounded inline-block">Rx Required</span>
                        )}
                        {(product.batch.stock_quantity || 0) === 0 ? (
                          <span className="text-[10px] font-bold text-red-500 bg-red-50 px-2 py-1 rounded inline-block">Out of Stock</span>
                        ) : (product.batch.stock_quantity || 0) <= 5 ? (
                          <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded inline-block">Only {(product.batch.stock_quantity || 0)} left</span>
                        ) : (
                          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded inline-block">In Stock</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="pt-3 border-t border-slate-100 flex items-end justify-between mt-auto">
                      <div>
                        {product.batch.selling_price > 0 ? (
                          <>
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold text-slate-900">₹{product.batch.selling_price}</span>
                            </div>
                            {product.batch.mrp && (
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs text-slate-400 line-through">MRP ₹{product.batch.mrp}</span>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="text-xs font-medium text-slate-500 italic">Price currently unavailable</div>
                        )}
                      </div>
                      <button 
                        onClick={(e) => handleAddToCart(e, product)}
                        disabled={(product.batch.stock_quantity || 0) === 0 || !product.batch.selling_price || product.batch.selling_price === 0}
                        className={`bg-white border rounded-lg p-2 transition-colors active:scale-95 group/btn flex items-center justify-center ${
                          ((product.batch.stock_quantity || 0) === 0 || !product.batch.selling_price || product.batch.selling_price === 0)
                            ? 'border-slate-200 text-slate-300 bg-slate-50 cursor-not-allowed'
                            : 'border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white'
                        }`}
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
                  <Filter className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">No products found</h3>
                <p className="text-slate-500 max-w-sm mb-6">
                  We couldn't find any products matching your selected filters. Try adjusting them.
                </p>
                <button 
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedSubcategory('All');
                    setSelectedManufacturer('All');
                    setSelectedRx('All');
                    setSelectedAvailability('All');
                    setPriceRange(5000);
                  }}
                  className="px-6 py-2 bg-emerald-100 text-emerald-700 font-bold rounded-lg hover:bg-emerald-200 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <ProductDetailsModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </section>
  );
}
