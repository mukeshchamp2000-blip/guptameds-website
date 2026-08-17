import fs from 'fs';
let code = fs.readFileSync('src/context/CartContext.tsx', 'utf8');

// replace Product with ProductWithBatch
code = code.replace("import { Product } from '../types';", "import { ProductWithBatch } from '../types/database';");
code = code.replace("export interface CartItem extends Product {", "export interface CartItem extends ProductWithBatch {");
code = code.replace("addToCart: (product: Product) => void;", "addToCart: (product: ProductWithBatch) => void;");
code = code.replace("const addToCart = (product: Product) => {", "const addToCart = (product: ProductWithBatch) => {");

// fixing ID check
code = code.replace("item.id === product.id", "item.product.id === product.product.id");

// replace item.price with item.batch.selling_price
code = code.replace("item.price * item.quantity", "item.batch.selling_price * item.quantity");
code = code.replace("acc + (item.price * item.quantity)", "acc + (item.batch.selling_price * item.quantity)");

fs.writeFileSync('src/context/CartContext.tsx', code);
console.log("Patched CartContext.tsx");
