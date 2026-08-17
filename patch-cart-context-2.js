import fs from 'fs';
let code = fs.readFileSync('src/context/CartContext.tsx', 'utf8');

code = code.replace(/item\.id/g, "item.product.id");

fs.writeFileSync('src/context/CartContext.tsx', code);
