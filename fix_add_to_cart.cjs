const fs = require('fs');
const path = './src/components/ProductGrid.tsx';
let content = fs.readFileSync(path, 'utf8');

const target = `disabled={product.stockCount === 0}`;
const replacement = `disabled={product.stockCount === 0 || !product.price || product.price === 0}`;

content = content.replace(target, replacement);

const target2 = `product.stockCount === 0
                            ? 'border-slate-200 text-slate-300 bg-slate-50 cursor-not-allowed'
                            : 'border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white'`;
const replacement2 = `(product.stockCount === 0 || !product.price || product.price === 0)
                            ? 'border-slate-200 text-slate-300 bg-slate-50 cursor-not-allowed'
                            : 'border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white'`;
                            
content = content.replace(target2, replacement2);

fs.writeFileSync(path, content);
