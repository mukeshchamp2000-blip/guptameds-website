import { supabaseAdmin } from './supabase-admin.js';

async function seed() {
    const { data: category, error: catErr } = await supabaseAdmin.from('categories').insert({
        name: 'Pain Relief',
        slug: 'pain-relief',
        description: 'Medicines for pain and fever'
    }).select().single();
    
    if (catErr) {
        console.log(catErr);
    }
    
    const catId = category ? category.id : (await supabaseAdmin.from('categories').select('id').eq('slug', 'pain-relief').single()).data?.id;

    const { data: product, error: prodErr } = await supabaseAdmin.from('products').insert({
        medicine_name: 'Paracetamol 500mg',
        generic_name: 'Paracetamol',
        brand_name: 'Test Brand',
        manufacturer: 'Test Manufacturer',
        salt_composition: 'Paracetamol 500mg',
        strength: '500mg',
        dosage_form: 'Tablet',
        category_id: catId,
        prescription_required: false,
        is_active: true
    }).select().single();

    if (prodErr) {
        console.log(prodErr);
    } else {
        console.log('Seeded product: ', product.id);
    }
}
seed();
