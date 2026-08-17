const fs = require('fs');
let code = fs.readFileSync('server/api.ts', 'utf8');

const isMockModeCheck = `const isMockMode = process.env.MOCK_MODE === 'true';

function requireDb() {
  if (!process.env.SUPABASE_URL || process.env.SUPABASE_URL.includes('mock.supabase.co')) {
    if (!isMockMode) {
      throw new Error("Supabase is not configured. (Set MOCK_MODE=true to allow mock data)");
    }
    return false;
  }
  return true;
}
`;

code = code.replace(/export const apiRouter = express\.Router\(\);/, `export const apiRouter = express.Router();\n\n${isMockModeCheck}`);

// GET /api/products
code = code.replace(/if \(!process\.env\.SUPABASE_URL \|\| process\.env\.SUPABASE_URL\.includes\('mock\.supabase\.co'\)\) \{/g, `if (!requireDb()) {`);

fs.writeFileSync('server/api.ts', code);
