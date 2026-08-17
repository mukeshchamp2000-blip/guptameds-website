import fs from 'fs';
let code = fs.readFileSync('src/components/CategorySection.tsx', 'utf8');

code = code.replace("import { getAllMedicines } from '../services/databaseService';", "import { getAvailableProducts } from '../services/databaseService';");
code = code.replace("import { MasterMedicineRecord } from '../types/database';", "");
code = code.replace("getAllMedicines().then(medicines => {", "getAvailableProducts().then(products => {\nconst medicines = products.map(p => p.product);");
code = code.replace("if (med.category) {", "if (med.category_id) {");
code = code.replace("categoryCounts[med.category] = (categoryCounts[med.category] || 0) + 1;", "categoryCounts[med.category_id] = (categoryCounts[med.category_id] || 0) + 1;");

fs.writeFileSync('src/components/CategorySection.tsx', code);
