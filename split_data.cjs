const fs = require('fs');

const medsPath = './src/data/medicinesDatabase.json';
const inventoryPath = './src/data/inventory.json';
const ordersPath = './src/data/orders.json';

const originalData = JSON.parse(fs.readFileSync(medsPath, 'utf8'));

const masterMeds = [];
const inventoryData = [];

originalData.forEach(med => {
    // 1. Create master medicine record
    const master = {
        product_id: med.product_id,
        medicine_name: med.medicine_name,
        generic_name: med.generic_name,
        brand_name: med.brand_name,
        manufacturer: med.manufacturer,
        salt_composition: med.salt_composition,
        strength: med.strength,
        dosage_form: med.dosage_form,
        pack_size: med.pack_size,
        category: med.category,
        subcategory: med.subcategory,
        disease_category: med.disease_category,
        prescription_required: med.prescription_required,
        description: med.description,
        uses: med.uses,
        benefits: med.benefits,
        dosage_information: med.dosage, // renamed
        side_effects: med.side_effects,
        warnings: med.warnings,
        contraindications: med.contraindications,
        drug_interactions: med.drug_interactions,
        pregnancy_information: med.pregnancy, // renamed
        breastfeeding_information: med.breastfeeding, // renamed
        kidney_warning: med.kidney_warning,
        liver_warning: med.liver_warning,
        driving_warning: med.driving_warning,
        alcohol_warning: med.alcohol_warning,
        storage_information: med.storage, // renamed
        ingredients: med.ingredients,
        alternative_medicines: med.alternative_medicines,
        similar_products: med.similar_products,
        search_keywords: med.search_keywords,
        faq: med.faq,
        seo: med.seo,
        image_reference: {
            image_url: med.image_url,
            gallery: med.gallery,
            thumbnail: med.thumbnail,
            alt_text: med.alt_text
        }
    };
    masterMeds.push(master);

    // 2. Create inventory record
    const inventory = {
        inventory_id: `INV-${med.product_id}`,
        product_id: med.product_id,
        sku: med.sku || `MDG-SKU-${med.product_id}`,
        store_id: 'STORE_MAIN',
        mrp: null,
        selling_price: null,
        discount_percentage: null,
        stock_quantity: 0,
        minimum_order_quantity: med.inventory?.minimum_order || 1,
        maximum_order_quantity: med.inventory?.maximum_order || 10,
        batch_number: null,
        manufacturing_date: null,
        expiry_date: null,
        supplier_name: null,
        supplier_invoice: null,
        purchase_price: null,
        gst_percentage: null,
        hsn_code: med.hsn || null,
        warehouse_location: null,
        availability: 'Out of Stock',
        low_stock_threshold: 5,
        is_active: true,
        last_updated: new Date().toISOString()
    };
    inventoryData.push(inventory);
});

fs.writeFileSync(medsPath, JSON.stringify(masterMeds, null, 2));
fs.writeFileSync(inventoryPath, JSON.stringify(inventoryData, null, 2));
if (!fs.existsSync(ordersPath)) {
    fs.writeFileSync(ordersPath, JSON.stringify([], null, 2));
}

console.log("Data separation completed successfully.");
