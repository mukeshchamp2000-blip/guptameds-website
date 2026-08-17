import express from 'express';
import { supabaseAdmin } from '../supabase-admin.js';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

export const apiRouter = express.Router();

function isUnconfigured() {
    return !process.env.SUPABASE_URL || process.env.SUPABASE_URL.includes('mock.supabase.co');
}

// -------------------------------------------------------------
// SECURE ADMIN MIDDLEWARE
// -------------------------------------------------------------
async function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'Missing authorization header' });
        }
        const token = authHeader.split(' ')[1];
        const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token);
        
        if (authError || !user) {
            return res.status(401).json({ error: 'Invalid authentication token' });
        }

        // Verify admin role
        const { data: profile, error: profileErr } = await supabaseAdmin
            .from('profiles')
            .select('role')
            .eq('id', user.id)
            .single();

        if (profileErr || !profile || profile.role !== 'admin') {
            return res.status(403).json({ error: 'Forbidden: Admin access required' });
        }

        (req as any).user = user;
        next();
    } catch (err) {
        res.status(500).json({ error: 'Internal server error during authentication' });
    }
}

// -------------------------------------------------------------
// PUBLIC ROUTES (Storefront)
// -------------------------------------------------------------

// GET /api/products
apiRouter.get('/products', async (req, res) => {
    try {
        if (isUnconfigured()) return res.json([]);

        // Fetch active products
        const { data: products, error: prodErr } = await supabaseAdmin
            .from('products')
            .select('*')
            .eq('is_active', true);
        if (prodErr) throw prodErr;

        // Get active batches
        const { data: batches, error: batchErr } = await supabaseAdmin
            .from('product_batches')
            .select('*')
            .eq('is_active', true)
            .order('expiry_date', { ascending: true, nullsFirst: false });
        if (batchErr) throw batchErr;

        const result = products.map((prod: any) => {
            // Find the first available active batch with stock
            const activeBatch = batches.find((b: any) => b.product_id === prod.id && b.stock_quantity > 0);
            if (!activeBatch) return null;
            return { product: prod, batch: activeBatch };
        }).filter(Boolean);

        res.json(result);
    } catch (error: any) {
        console.error('Error fetching products:', error);
        res.status(500).json({ error: 'Failed to fetch products', details: error.message });
    }
});

// GET /api/products/search
apiRouter.get('/products/search', async (req, res) => {
    try {
        if (isUnconfigured()) return res.json([]);

        const query = (req.query.q as string || '').toLowerCase().trim();
        
        if (!query) {
            // Return all active available if no query
            const { data: products, error: prodErr } = await supabaseAdmin.from('products').select('*').eq('is_active', true);
            const { data: batches, error: batchErr } = await supabaseAdmin.from('product_batches').select('*').eq('is_active', true);
            if (prodErr || batchErr) throw new Error('Database error');
            const result = products.map((prod: any) => {
                const activeBatch = batches.find((b: any) => b.product_id === prod.id && b.stock_quantity > 0);
                if (!activeBatch) return null;
                return { product: prod, batch: activeBatch };
            }).filter(Boolean);
            return res.json(result);
        }

        // Use the optimized RPC function for cross-table partial word matching
        const { data: rpcResults, error: rpcErr } = await supabaseAdmin
            .rpc('search_medicines', { search_query: query });

        if (rpcErr) {
            console.error('RPC Error:', rpcErr);
            throw rpcErr;
        }

        // Transform flat RPC results back into { product, batch } structure
        const result = (rpcResults || []).map((row: any) => ({
            product: {
                id: row.product_id,
                medicine_name: row.medicine_name,
                generic_name: row.generic_name,
                brand_name: row.brand_name,
                manufacturer: row.manufacturer,
                salt_composition: row.salt_composition,
                strength: row.strength,
                dosage_form: row.dosage_form,
                pack_size: row.pack_size,
                category_id: row.category_id,
                subcategory: row.subcategory,
                disease_category: row.disease_category,
                image_url: row.image_url,
                prescription_required: row.prescription_required
            },
            batch: {
                id: row.batch_id,
                sku: row.sku,
                batch_number: row.batch_number,
                mrp: row.mrp,
                selling_price: row.selling_price,
                stock_quantity: row.stock_quantity,
                expiry_date: row.expiry_date
            }
        }));

        res.json(result);
    } catch (error: any) {
        console.error('Error searching products:', error);
        res.status(500).json({ error: 'Failed to search products', details: error.message });
    }
});

// GET /api/products/:id
apiRouter.get('/products/:id', async (req, res) => {
    try {
        if (isUnconfigured()) return res.status(404).json({ error: 'Product not found' });

        const { id } = req.params;

        const { data: product, error: prodErr } = await supabaseAdmin
            .from('products')
            .select('*')
            .eq('id', id)
            .single();

        if (prodErr || !product) return res.status(404).json({ error: 'Product not found' });

        const { data: batches, error: batchErr } = await supabaseAdmin
            .from('product_batches')
            .select('*')
            .eq('product_id', id)
            .eq('is_active', true)
            .order('expiry_date', { ascending: true, nullsFirst: false });
        
        if (batchErr) throw batchErr;
        
        const activeBatch = batches.find((b: any) => b.stock_quantity > 0) || batches[0] || null;
        if(!activeBatch) return res.status(404).json({ error: 'No active batch found for product' });

        res.json({ product, batch: activeBatch });
    } catch (error: any) {
        res.status(500).json({ error: 'Failed to fetch product', details: error.message });
    }
});

// POST /api/checkout
apiRouter.post('/checkout', async (req, res) => {
    try {
        if (isUnconfigured()) {
            return res.json({ order: { order_number: `ORD-${Date.now().toString().slice(-6)}`, status: 'PENDING' } });
        }

        const { items, address, paymentMethod } = req.body;
        
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'Missing authorization header' });
        }
        const token = authHeader.split(' ')[1];
        const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token);
        if (authError || !user) {
            return res.status(401).json({ error: 'Invalid authentication token' });
        }

        if (paymentMethod !== 'COD') {
            return res.status(400).json({ error: 'Only Cash on Delivery (COD) is supported at this time.' });
        }

        const order_number = `ORD-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`;
        
        const { data: order, error: orderErr } = await supabaseAdmin.from('orders').insert({
            order_number,
            user_id: user.id,
            status: 'PENDING',
            payment_method: 'COD',
            payment_status: 'PENDING',
            subtotal: 0,
            delivery_charge: 0,
            discount: 0,
            grand_total: 0,
            shipping_name: address?.name || 'Customer',
            shipping_phone: address?.phone || '0000000000',
            shipping_address: address?.address_line1 || '',
            shipping_city: address?.city || '',
            shipping_state: address?.state || '',
            shipping_postal_code: address?.postal_code || ''
        }).select().single();

        if (orderErr) throw orderErr;
        res.json({ order });
    } catch (error: any) {
        console.error('Checkout error:', error);
        res.status(500).json({ error: 'Checkout failed', details: error.message });
    }
});
