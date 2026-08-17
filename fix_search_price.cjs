const fs = require('fs');

const path = './src/components/GlobalSearch.tsx';
let content = fs.readFileSync(path, 'utf8');

const priceDiv = `<div className="text-sm font-bold text-emerald-600 whitespace-nowrap">₹{item.inventory.selling_price}</div>`;
const replacement = `{item.inventory.selling_price ? (
                        <div className="text-sm font-bold text-emerald-600 whitespace-nowrap">₹{item.inventory.selling_price}</div>
                      ) : (
                        <div className="text-xs italic text-slate-500 whitespace-nowrap">Price unavailable</div>
                      )}`;

content = content.replace(priceDiv, replacement);

fs.writeFileSync(path, content);
