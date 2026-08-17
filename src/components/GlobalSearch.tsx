import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, MapPin, ChevronDown, Pill, Stethoscope, FlaskConical, AlertCircle, ShoppingBag } from 'lucide-react';
import { getAvailableProducts } from '../services/databaseService';
import { ProductWithBatch } from '../types/database';
import { useNavigate } from 'react-router-dom';

export function GlobalSearch({ isMobile = false }: { isMobile?: boolean }) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const [allProducts, setAllProducts] = useState<ProductWithBatch[]>([]);
const navigate = useNavigate();

  useEffect(() => {
    getAvailableProducts().then(setAllProducts);
  }, []);

  const results = useMemo(() => {
    if (!query) return [];
    const lowerQuery = query.toLowerCase();
    
    return allProducts.filter(item => {
      const med = item.product;
      const inv = item.batch;
      return (
        med.medicine_name.toLowerCase().includes(lowerQuery) ||
        (med.generic_name && med.generic_name.toLowerCase().includes(lowerQuery)) ||
        (med.brand_name && med.brand_name.toLowerCase().includes(lowerQuery)) ||
        (med.salt_composition && med.salt_composition.toLowerCase().includes(lowerQuery)) ||
        (med.manufacturer && med.manufacturer.toLowerCase().includes(lowerQuery)) ||
        (med.category && med.category.toLowerCase().includes(lowerQuery)) ||
        (med.subcategory && med.subcategory.toLowerCase().includes(lowerQuery)) ||
        (med.disease_category && med.disease_category.toLowerCase().includes(lowerQuery)) ||
        (inv.sku && inv.sku.toLowerCase().includes(lowerQuery)) ||
        (med.search_keywords && med.search_keywords.some(k => k.toLowerCase().includes(lowerQuery)))
      );
    }).slice(0, 10);
  }, [query, allProducts]);

  return (
    <div className={`flex-1 relative ${isMobile ? 'mt-4 md:hidden' : 'hidden md:flex max-w-3xl'}`} ref={searchRef}>
      <div className={`w-full flex items-center bg-slate-50 border transition-all shadow-sm z-20 relative ${isFocused ? 'border-emerald-500 ring-1 ring-emerald-500 bg-white' : 'border-slate-300'} ${isFocused && query ? 'rounded-t-lg' : 'rounded-lg'}`}>
        
        {!isMobile && (
          <div className="flex items-center px-3 border-r border-slate-300 gap-1 text-slate-500 shrink-0 cursor-pointer hover:bg-slate-100 rounded-tl-lg py-2.5">
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-medium whitespace-nowrap">New Delhi</span>
            <ChevronDown className="w-4 h-4" />
          </div>
        )}
        
        <div className="flex-1 flex items-center px-4">
          <input 
            type="text" 
            placeholder={isMobile ? "Search medicines..." : "Search for medicines..."} 
            className="w-full bg-transparent border-none focus:outline-none text-sm py-2.5 text-slate-900 placeholder:text-slate-400"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
          />
          <Search className="w-5 h-5 text-slate-400" />
        </div>
      </div>

      {isFocused && query && (
        <div className="absolute top-full left-0 right-0 bg-white border border-t-0 border-emerald-500 rounded-b-lg shadow-lg z-30 max-h-[400px] overflow-y-auto">
          {results.length > 0 ? (
            <ul className="divide-y divide-slate-100">
              {results.map((item) => (
                <li key={item.product.id} onClick={() => { setIsFocused(false); navigate(`/product/${item.product.id}`); }} className="p-3 hover:bg-slate-50 cursor-pointer flex items-start gap-3 transition-colors">
                  <div className="bg-slate-100 p-2 rounded-lg text-emerald-600 shrink-0 mt-1">
                    <Pill className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <div className="text-sm font-bold text-slate-900 truncate">{item.product.medicine_name}</div>
                      {item.batch.selling_price ? (
                        <div className="text-sm font-bold text-emerald-600 whitespace-nowrap">₹{item.batch.selling_price}</div>
                      ) : (
                        <div className="text-xs italic text-slate-500 whitespace-nowrap">Price unavailable</div>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 truncate mb-1">
                      {item.product.brand_name || item.product.manufacturer} • {item.product.strength} • {item.product.dosage_form}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      {item.product.prescription_required && (
                        <span className="inline-flex text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">
                          Rx Required
                        </span>
                      )}
                      <span className={`inline-flex text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                        item.batch.stock_quantity > 5 ? 'text-emerald-700 bg-emerald-50 border-emerald-200' :
                        item.batch.stock_quantity > 0 ? 'text-orange-700 bg-orange-50 border-orange-200' :
                        'text-red-700 bg-red-50 border-red-200'
                      }`}>
                        {item.batch.stock_quantity > 5 ? 'In Stock' : item.batch.stock_quantity > 0 ? 'Low Stock' : 'Out of Stock'}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-8 text-center text-slate-500 flex flex-col items-center">
              <Search className="w-8 h-8 text-slate-300 mb-2" />
              <p className="text-sm font-medium">No medicines found</p>
              <p className="text-xs mt-1">Try searching for a generic name or condition.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
