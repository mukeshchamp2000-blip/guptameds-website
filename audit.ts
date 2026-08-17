import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabaseAdmin = createClient(
  process.env.SUPABASE_URL || 'mock',
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'mock'
);

async function runAudit() {
  const medPath = path.join(process.cwd(), 'src', 'data', 'medicinesDatabase.json');
  const invPath = path.join(process.cwd(), 'src', 'data', 'inventory.json');

  let legacyMeds = 0;
  let legacyInvs = 0;
  try {
    const meds = JSON.parse(fs.readFileSync(medPath, 'utf8'));
    legacyMeds = meds.length;
  } catch (e) {}

  let supabaseProducts = 0;
  try {
    const { count, error } = await supabaseAdmin.from('products').select('*', { count: 'exact', head: true });
    if (!error) supabaseProducts = count || 0;
  } catch (e) {}

  console.log(`LEGACY PRODUCTS: ${legacyMeds}`);
  console.log(`SUPABASE PRODUCTS: ${supabaseProducts}`);
}

runAudit();
