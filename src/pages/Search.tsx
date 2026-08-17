import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search as SearchIcon, Filter, ShieldAlert, Package } from 'lucide-react';
import { searchProducts } from '../services/databaseService';
import { ProductWithBatch } from '../types/database';
import { useCart } from '../context/CartContext';

export function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [results, setResults] = useState<ProductWithBatch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    searchProducts(query)
      .then(res => setResults(res))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [query]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const q = new FormData(form).get('q') as string;
    setSearchParams({ q });
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Search Header */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-8">
          <form onSubmit={handleSearch} className="flex gap-4">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                type="text" 
                name="q"
                defaultValue={query}
                placeholder="Search for medicines, brands, or health conditions..." 
                className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 text-lg"
              />
            </div>
            <button type="submit" className="px-8 py-4 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors">
              Search
            </button>
          </form>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-900 flex items-center">
                  <Filter className="w-4 h-4 mr-2" /> Filters
                </h3>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-slate-700 mb-2 text-sm">Availability</h4>
                  <label className="flex items-center space-x-2 text-sm text-slate-600">
                    <input type="checkbox" className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
                    <span>In Stock Only</span>
                  </label>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <h4 className="font-medium text-slate-700 mb-2 text-sm">Prescription</h4>
                  <label className="flex items-center space-x-2 text-sm text-slate-600 mb-2">
                    <input type="checkbox" className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
                    <span>Rx Required</span>
                  </label>
                  <label className="flex items-center space-x-2 text-sm text-slate-600">
                    <input type="checkbox" className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
                    <span>OTC (Over the Counter)</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Results Grid */}
          <div className="flex-1">
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              {loading ? 'Searching...' : `Found ${results.length} results for "${query}"`}
            </h2>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 h-72 animate-pulse">
                    <div className="w-full h-32 bg-slate-100 rounded-xl mb-4"></div>
                    <div className="h-4 bg-slate-100 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-slate-100 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : results.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((item) => (
                  <div key={item.product.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow group cursor-pointer" onClick={() => navigate(`/product/${item.product.id}`)}>
                    <div className="relative h-40 bg-slate-50 rounded-xl mb-4 p-4 flex items-center justify-center">
                      {item.product.prescription_required && (
                        <span className="absolute top-2 left-2 bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center">
                          <ShieldAlert className="w-3 h-3 mr-1" /> Rx
                        </span>
                      )}
                      {item.product.image_url ? (
                        <img src={item.product.image_url} alt={item.product.medicine_name} className="max-h-full object-contain mix-blend-multiply" />
                      ) : (
                        <Package className="w-16 h-16 text-slate-200" />
                      )}
                    </div>
                    <div className="mb-2">
                      <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">{item.product.category_id || 'Medicine'}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">{item.product.medicine_name}</h3>
                    <p className="text-sm text-slate-500 mb-4 line-clamp-1">{item.product.salt_composition || item.product.generic_name}</p>
                    
                    <div className="flex items-center justify-between mt-auto">
                      <div>
                        <span className="text-lg font-bold text-slate-900">₹{item.batch.selling_price}</span>
                        {item.batch.discount_percentage > 0 && (
                           <span className="text-xs text-slate-400 line-through ml-2">₹{item.batch.mrp}</span>
                        )}
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); addToCart(item as any); }}
                        disabled={item.batch.stock_quantity <= 0}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          item.batch.stock_quantity <= 0 
                          ? 'bg-slate-100 text-slate-400' 
                          : 'bg-slate-900 text-white hover:bg-emerald-600'
                        }`}
                      >
                        {item.batch.stock_quantity <= 0 ? 'Out' : 'Add'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-100">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <SearchIcon className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">No medicines found</h3>
                <p className="text-slate-500">We couldn't find any matches for "{query}". Try checking your spelling or use more general terms.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
