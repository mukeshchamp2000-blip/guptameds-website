const fs = require('fs');

const path = './src/components/ProductDetailsModal.tsx';
let content = fs.readFileSync(path, 'utf8');

content = content.replace(
  "const med = product.medicineRecord;",
  "const med = product.medicineRecord;\n  const inv = product.inventoryRecord;"
);

content = content.replace(
  "med?.batch_number",
  "inv?.batch_number"
);

content = content.replace(
  "{med.batch_number}",
  "{inv.batch_number}"
);

content = content.replace(
  "med?.expiry_date",
  "inv?.expiry_date"
);

content = content.replace(
  "{med.expiry_date}",
  "{inv.expiry_date}"
);

fs.writeFileSync(path, content);
