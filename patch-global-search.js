import fs from 'fs';
let code = fs.readFileSync('src/components/GlobalSearch.tsx', 'utf8');

code = code.replace("import { getAvailableProducts, ProductWithInventory } from '../services/databaseService';", "import { getAvailableProducts } from '../services/databaseService';\nimport { ProductWithBatch } from '../types/database';\nimport { useNavigate } from 'react-router-dom';");

code = code.replace("const [allProducts, setAllProducts] = useState<ProductWithInventory[]>([]);", "const [allProducts, setAllProducts] = useState<ProductWithBatch[]>([]);\nconst navigate = useNavigate();");

// Replace medicine -> product and inventory -> batch
code = code.replace(/item\.medicine/g, "item.product");
code = code.replace(/item\.inventory/g, "item.batch");
// Prescription checking logic
code = code.replace("item.product.prescription_required === 'Yes'", "item.product.prescription_required");

// In the onClick for the search results, add navigation
code = code.replace('<li key={item.product.product_id}', '<li key={item.product.id} onClick={() => { setIsFocused(false); navigate(`/product/${item.product.id}`); }}');
// But product_id is also used as key, need to fix that
code = code.replace('item.product.product_id', 'item.product.id');

fs.writeFileSync('src/components/GlobalSearch.tsx', code);
