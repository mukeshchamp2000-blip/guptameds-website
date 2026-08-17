import express from 'express';
import { supabaseAdmin } from '../supabase-admin.js';
import { v4 as uuidv4 } from 'uuid';

export const adminApiRouter = express.Router();

// Middleware to verify admin token
function isUnconfigured() {
    return !process.env.SUPABASE_URL || process.env.SUPABASE_URL.includes('mock.supabase.co');
}

// Middleware to verify admin token
const verifyAdmin = async (req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (isUnconfigured()) {
      return next();
  }

  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'Missing authorization header' });
  }

  const token = authHeader.replace('Bearer ', '');

  try {
    const { data: { user }, error: authErr } = await supabaseAdmin.auth.getUser(token);
    
    if (authErr || !user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    const { data: adminUser, error: adminErr } = await supabaseAdmin
      .from('admin_users')
      .select('*')
      .eq('id', user.id)
      .single();

    if (adminErr || !adminUser) {
      return res.status(403).json({ error: 'Unauthorized: Admin access required' });
    }

    next();
  } catch (err) {
    res.status(500).json({ error: 'Server error during authentication' });
  }
};

adminApiRouter.use(verifyAdmin);

// Dashboard
adminApiRouter.get('/dashboard', async (req, res) => {
    // Stub for now. Ideally count products, batches, orders
    res.json({ success: true, message: 'Dashboard endpoint' });
});

// Products
adminApiRouter.get('/products', async (req, res) => { try { if (isUnconfigured()) return res.json([]);
        const { data, error } = await supabaseAdmin.from('products').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        res.json(data);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
});

adminApiRouter.post('/products', async (req, res) => {
    try {
        const { data, error } = await supabaseAdmin.from('products').insert([req.body]).select().single();
        if (error) throw error;
        res.json(data);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
});

adminApiRouter.put('/products/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { data, error } = await supabaseAdmin.from('products').update(req.body).eq('id', id).select().single();
        if (error) throw error;
        res.json(data);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
});

adminApiRouter.delete('/products/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { error } = await supabaseAdmin.from('products').delete().eq('id', id);
        if (error) throw error;
        res.json({ success: true });
    } catch (e: any) { res.status(500).json({ error: e.message }); }
});

// Batches
adminApiRouter.get('/products/:id/batches', async (req, res) => { try { if (isUnconfigured()) return res.json([]);
        const { id } = req.params;
        const { data, error } = await supabaseAdmin.from('product_batches').select('*').eq('product_id', id).order('created_at', { ascending: false });
        if (error) throw error;
        res.json(data);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
});

adminApiRouter.post('/products/:id/batches', async (req, res) => {
    try {
        const { id } = req.params;
        const payload = { ...req.body, product_id: id };
        const { data, error } = await supabaseAdmin.from('product_batches').insert([payload]).select().single();
        if (error) throw error;
        res.json(data);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
});

adminApiRouter.put('/batches/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { data, error } = await supabaseAdmin.from('product_batches').update(req.body).eq('id', id).select().single();
        if (error) throw error;
        res.json(data);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
});

adminApiRouter.delete('/batches/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { error } = await supabaseAdmin.from('product_batches').delete().eq('id', id);
        if (error) throw error;
        res.json({ success: true });
    } catch (e: any) { res.status(500).json({ error: e.message }); }
});

// Orders
adminApiRouter.get('/orders', async (req, res) => { try { if (isUnconfigured()) return res.json([]);
        const { data, error } = await supabaseAdmin.from('orders').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        res.json(data);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
});

adminApiRouter.put('/orders/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const { data, error } = await supabaseAdmin.from('orders').update({ status }).eq('id', id).select().single();
        if (error) throw error;
        // Also insert to history
        await supabaseAdmin.from('order_status_history').insert([{ order_id: id, status }]);
        res.json(data);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
});

// Prescriptions
adminApiRouter.get('/prescriptions', async (req, res) => { try { if (isUnconfigured()) return res.json([]);
        const { data, error } = await supabaseAdmin.from('prescriptions').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        res.json(data);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
});

adminApiRouter.put('/prescriptions/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { status, admin_notes } = req.body;
        const { data, error } = await supabaseAdmin.from('prescriptions').update({ status, admin_notes }).eq('id', id).select().single();
        if (error) throw error;
        res.json(data);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
});

// Image Upload
adminApiRouter.post('/upload-image', express.json({limit: '10mb'}), async (req, res) => {
    try {
        const { image, filename } = req.body;
        if (!image) return res.status(400).json({ error: 'No image provided' });
        
        if (process.env.MOCK_MODE === 'true' && (!process.env.SUPABASE_URL || process.env.SUPABASE_URL.includes('mock.supabase.co'))) {
            return res.json({ success: true, url: 'mock_url' });
        }

        const base64Data = image.replace(/^data:image\/\w+;base64,/, '');
        const buffer = Buffer.from(base64Data, 'base64');
        const fileExt = filename ? filename.split('.').pop() : 'png';
        const fileName = `${uuidv4()}.${fileExt}`;

        const { data, error } = await supabaseAdmin.storage
          .from('products')
          .upload(fileName, buffer, {
            contentType: `image/${fileExt}`,
            upsert: false
          });

        if (error) throw error;
        const { data: { publicUrl } } = supabaseAdmin.storage.from('products').getPublicUrl(fileName);
        res.json({ success: true, url: publicUrl });
    } catch (e: any) { res.status(500).json({ error: e.message }); }
});

adminApiRouter.post('/import', async (req, res) => {
    res.json({ success: true, message: 'Import logic stub' });
});

adminApiRouter.get('/export', async (req, res) => {
    res.json({ success: true, message: 'Export logic stub' });
});

adminApiRouter.get('/categories', async (req, res) => { try { if (isUnconfigured()) return res.json([]);
        const { data, error } = await supabaseAdmin.from('categories').select('*').order('name');
        if (error) throw error;
        res.json(data);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
});

adminApiRouter.post('/categories', async (req, res) => {
    try {
        const { data, error } = await supabaseAdmin.from('categories').insert([req.body]).select().single();
        if (error) throw error;
        res.json(data);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
});
