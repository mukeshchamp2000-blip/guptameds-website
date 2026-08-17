import fs from 'fs';
let code = fs.readFileSync('src/components/CartDrawer.tsx', 'utf8');

code = code.replace(/import \{ getProductWithInventory \} from '\.\.\/services\/databaseService';/g, "");

fs.writeFileSync('src/components/CartDrawer.tsx', code);
