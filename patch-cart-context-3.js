import fs from 'fs';
let code = fs.readFileSync('src/context/CartContext.tsx', 'utf8');

code = code.replace(/product\.id/g, "product.product.id");

fs.writeFileSync('src/context/CartContext.tsx', code);
