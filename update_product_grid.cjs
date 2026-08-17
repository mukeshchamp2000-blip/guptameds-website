const fs = require('fs');

const path = './src/components/ProductGrid.tsx';
let content = fs.readFileSync(path, 'utf8');

// replace imports
content = content.replace(
  "import medicinesData from '../data/medicinesDatabase.json';\nimport { MedicineRecord } from '../types/medicineDatabase';\nimport { mapMedicineToProduct } from '../utils/productAdapter';",
  "import { getAvailableProducts } from '../services/databaseService';\nimport { mapProductWithInventoryToProduct } from '../utils/productAdapter';"
);

// add useEffect
content = content.replace(
  "import React, { useState, useMemo } from 'react';",
  "import React, { useState, useMemo, useEffect } from 'react';"
);

// replace allProducts logic
const allProductsRegex = /const allProducts = useMemo\(\(\) => \{\n\s+return \(medicinesData as MedicineRecord\[\]\)\.map\(mapMedicineToProduct\);\n\s+\}, \[\]\);/g;

const replacement = `const [allProducts, setAllProducts] = useState<Product[]>([]);
  useEffect(() => {
    getAvailableProducts().then(products => {
      setAllProducts(products.map(mapProductWithInventoryToProduct));
    });
  }, []);`;

content = content.replace(allProductsRegex, replacement);

fs.writeFileSync(path, content);
