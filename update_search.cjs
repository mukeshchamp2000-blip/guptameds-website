const fs = require('fs');
const path = './src/components/GlobalSearch.tsx';
let content = fs.readFileSync(path, 'utf8');

content = content.replace(
  "import medicinesData from '../data/medicinesDatabase.json';\nimport { MedicineRecord } from '../types/medicineDatabase';",
  "import { getAvailableProducts, ProductWithInventory } from '../services/databaseService';"
);

// We need to fetch all available products on mount or when focused.
// Let's load them on mount to keep it simple.
const resultsBlock = `const [allProducts, setAllProducts] = useState<ProductWithInventory[]>([]);

  useEffect(() => {
    getAvailableProducts().then(setAllProducts);
  }, []);

  const results = useMemo(() => {
    if (!query) return [];
    const lowerQuery = query.toLowerCase();
    
    return allProducts.filter(item => {
      const med = item.medicine;
      const inv = item.inventory;
      return (
        med.medicine_name.toLowerCase().includes(lowerQuery) ||
        (med.generic_name && med.generic_name.toLowerCase().includes(lowerQuery)) ||
        (med.brand_name && med.brand_name.toLowerCase().includes(lowerQuery)) ||
        (med.salt_composition && med.salt_composition.toLowerCase().includes(lowerQuery)) ||
        (med.manufacturer && med.manufacturer.toLowerCase().includes(lowerQuery)) ||
        (med.category && med.category.toLowerCase().includes(lowerQuery)) ||
        (med.subcategory && med.subcategory.toLowerCase().includes(lowerQuery)) ||
        (med.disease_category && med.disease_category.toLowerCase().includes(lowerQuery)) ||
        (inv.sku && inv.sku.toLowerCase().includes(lowerQuery)) ||
        (med.search_keywords && med.search_keywords.some(k => k.toLowerCase().includes(lowerQuery)))
      );
    }).slice(0, 10);
  }, [query, allProducts]);`;

content = content.replace(/const results = useMemo\(\(\) => \{[\s\S]*?\}, \[query\]\);/m, resultsBlock);

// Replace pricing and inventory in the render
content = content.replace(/item\.product_id/g, 'item.medicine.product_id');
content = content.replace(/item\.medicine_name/g, 'item.medicine.medicine_name');
content = content.replace(/item\.pricing\.selling_price/g, 'item.inventory.selling_price');
content = content.replace(/item\.brand_name/g, 'item.medicine.brand_name');
content = content.replace(/item\.manufacturer/g, 'item.medicine.manufacturer');
content = content.replace(/item\.strength/g, 'item.medicine.strength');
content = content.replace(/item\.dosage_form/g, 'item.medicine.dosage_form');
content = content.replace(/item\.prescription_required/g, 'item.medicine.prescription_required');
content = content.replace(/item\.inventory\.stock/g, 'item.inventory.stock_quantity');

fs.writeFileSync(path, content);
