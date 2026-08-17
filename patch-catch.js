import fs from 'fs';
let code = fs.readFileSync('server/api.ts', 'utf8');

code = code.replace(/catch \(error\) {\n    console.error\('Error fetching products:', error\);\n    res.status\(500\)\.json\({ error: 'Failed to fetch products' }\);\n  }/g, 
`catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products', details: error.message });
  }`);

fs.writeFileSync('server/api.ts', code);
