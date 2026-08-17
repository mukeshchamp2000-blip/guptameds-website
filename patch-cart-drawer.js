import fs from 'fs';
let code = fs.readFileSync('src/components/CartDrawer.tsx', 'utf8');

code = code.replace(/item\.id/g, "item.product.id");
code = code.replace(/item\.image/g, "item.product.image_url");
code = code.replace(/item\.name/g, "item.product.medicine_name");
code = code.replace(/item\.brand/g, "(item.product.brand_name || item.product.manufacturer)");
code = code.replace(/item\.price/g, "item.batch.selling_price");
code = code.replace(/item\.originalPrice/g, "item.batch.mrp");
code = code.replace(/item\.prescriptionRequired/g, "item.product.prescription_required");

fs.writeFileSync('src/components/CartDrawer.tsx', code);
console.log("Patched CartDrawer");
