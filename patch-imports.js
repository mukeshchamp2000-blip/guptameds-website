import fs from 'fs';

let code = fs.readFileSync('server/api.ts', 'utf8');

const imports = "import express from 'express';\nimport fs from 'fs';\nimport path from 'path';";
code = code.replace("import express from 'express';", imports);

const dynamicImportFs = "const fs = await import('fs');";
const dynamicImportPath = "const path = await import('path');";

code = code.replace(dynamicImportFs, "");
code = code.replace(dynamicImportPath, "");

fs.writeFileSync('server/api.ts', code);
console.log("Patched api.ts imports");
