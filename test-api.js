import fs from 'fs';
import path from 'path';

const medPath = path.join(process.cwd(), 'src', 'data', 'medicinesDatabase.json');
const invPath = path.join(process.cwd(), 'src', 'data', 'inventory.json');

try {
  const meds = JSON.parse(fs.readFileSync(medPath, 'utf8'));
  const invs = JSON.parse(fs.readFileSync(invPath, 'utf8'));

  const products = meds.map((med) => {
    const inv = invs.find((i) => i.product_id === med.product_id);
    if (inv && inv.is_active) {
      return { medicine: med, inventory: inv };
    }
    return null;
  }).filter(Boolean);
  
  console.log("Found products:", products.length);
} catch (e) {
  console.error("Error:", e);
}
