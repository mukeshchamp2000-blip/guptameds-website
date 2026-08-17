import fs from 'fs';

let code = fs.readFileSync('src/App.tsx', 'utf8');

const newImports = `import { ProductDetails } from './pages/ProductDetails';
import { Search } from './pages/Search';`;

code = code.replace("import { Checkout } from './pages/Checkout';", `import { Checkout } from './pages/Checkout';\n${newImports}`);

code = code.replace('<Route path="/search" element={<div className="p-8 text-center">Search Results (Coming Soon)</div>} />', '<Route path="/search" element={<Search />} />');
code = code.replace('<Route path="/product/:id" element={<div className="p-8 text-center">Product Details (Coming Soon)</div>} />', '<Route path="/product/:id" element={<ProductDetails />} />');

fs.writeFileSync('src/App.tsx', code);
console.log("Patched App.tsx");
