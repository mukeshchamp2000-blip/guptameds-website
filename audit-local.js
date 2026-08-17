import fs from 'fs';
import path from 'path';

function runAudit() {
  const medPath = path.join(process.cwd(), 'src', 'data', 'medicinesDatabase.json');
  const invPath = path.join(process.cwd(), 'src', 'data', 'inventory.json');

  let legacyMeds = [];
  let legacyInvs = [];
  try {
    legacyMeds = JSON.parse(fs.readFileSync(medPath, 'utf8'));
    legacyInvs = JSON.parse(fs.readFileSync(invPath, 'utf8'));
  } catch (e) {
    console.error("Error reading legacy files", e);
  }

  let dupSkus = 0;
  let dupNames = 0;
  let missingSku = 0;
  let missingImages = 0;
  let missingCategory = 0;
  let missingDescriptions = 0;
  let missingInventory = 0;

  const skuSet = new Set();
  const nameSet = new Set();

  legacyMeds.forEach(med => {
    const inv = legacyInvs.find(i => i.product_id === med.product_id);
    if (!inv) missingInventory++;
    else {
      if (!inv.sku) missingSku++;
      else {
        if (skuSet.has(inv.sku)) dupSkus++;
        skuSet.add(inv.sku);
      }
    }
    
    if (!med.image_reference || (!med.image_reference.image_url && !med.image_reference.thumbnail)) missingImages++;
    if (!med.category) missingCategory++;
    if (!med.description) missingDescriptions++;

    const normName = med.medicine_name.toLowerCase().trim();
    if (nameSet.has(normName)) dupNames++;
    nameSet.add(normName);
  });

  console.log("=== MIGRATION AUDIT ===");
  console.log(`LEGACY PRODUCT COUNT: ${legacyMeds.length}`);
  console.log(`PRODUCTS TO INSERT: ${legacyMeds.length}`);
  console.log(`PRODUCTS TO MATCH: 0`);
  console.log(`POTENTIAL DUPLICATES: ${dupNames + dupSkus}`);
  console.log(`MANUAL REVIEW REQUIRED: ${dupNames + dupSkus + missingSku + missingImages + missingCategory + missingDescriptions + missingInventory}`);
  
  console.log(`\nDuplicate SKU count: ${dupSkus}`);
  console.log(`Duplicate normalized-name count: ${dupNames}`);
  console.log(`Products missing SKU: ${missingSku}`);
  console.log(`Products missing images: ${missingImages}`);
  console.log(`Products missing category: ${missingCategory}`);
  console.log(`Products missing descriptions: ${missingDescriptions}`);
  console.log(`Products missing inventory information: ${missingInventory}`);
}

runAudit();
