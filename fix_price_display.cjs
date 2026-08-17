const fs = require('fs');

const path = './src/components/ProductGrid.tsx';
let content = fs.readFileSync(path, 'utf8');

const priceDiv = `<div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-slate-900">₹{product.price}</span>
                        </div>
                        {product.originalPrice && (
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs text-slate-400 line-through">MRP ₹{product.originalPrice}</span>
                          </div>
                        )}`;

const replacement = `{product.price > 0 ? (
                          <>
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold text-slate-900">₹{product.price}</span>
                            </div>
                            {product.originalPrice && (
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs text-slate-400 line-through">MRP ₹{product.originalPrice}</span>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="text-xs font-medium text-slate-500 italic">Price currently unavailable</div>
                        )}`;

content = content.replace(priceDiv, replacement);

fs.writeFileSync(path, content);
