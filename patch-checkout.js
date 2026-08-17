import fs from 'fs';
let code = fs.readFileSync('server/api.ts', 'utf8');

// We need to replace the entire checkout route.
const newCheckout = `
// POST /api/checkout
apiRouter.post('/checkout', async (req, res) => {
  try {
    const { items, address, paymentMethod } = req.body;
    
    // Check DB
    requireDb();

    // In production, validate user_id from auth token, not from body!
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Missing authorization header' });
    }
    const token = authHeader.split(' ')[1];
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token);
    if (authError || !user) {
      return res.status(401).json({ error: 'Invalid authentication token' });
    }
    
    // Enforce COD only
    if (paymentMethod !== 'COD') {
      return res.status(400).json({ error: 'Only Cash on Delivery (COD) is supported at this time.' });
    }
    
    let subtotal = 0;
    const validItems = [];
    
    // Process items
    for (const item of items) {
      // 1. Get product
      const { data: prod, error: prodErr } = await supabaseAdmin.from('products').select('*').eq('id', item.id).single();
      if (prodErr || !prod) {
        throw new Error(\`Product \${item.name || item.id} not found\`);
      }
      
      if (!prod.active) {
        throw new Error(\`Product \${prod.name} is not currently available\`);
      }
      
      // 2. Find valid batches (FEFO)
      const { data: batches, error: batchErr } = await supabaseAdmin
        .from('product_batches')
        .select('*')
        .eq('product_id', item.id)
        .eq('active', true)
        .gt('stock_quantity', 0)
        .gt('expiry_date', new Date().toISOString())
        .order('expiry_date', { ascending: true });
        
      if (batchErr) {
        throw new Error(\`Error fetching batches for \${prod.name}\`);
      }
      
      let remainingQty = item.quantity;
      const assignedBatches = [];
      let itemSubtotal = 0;
      
      for (const batch of batches) {
        if (remainingQty <= 0) break;
        
        const qtyFromBatch = Math.min(batch.stock_quantity, remainingQty);
        assignedBatches.push({
          batch_id: batch.id,
          quantity: qtyFromBatch,
          unit_price: batch.price
        });
        
        itemSubtotal += batch.price * qtyFromBatch;
        remainingQty -= qtyFromBatch;
      }
      
      if (remainingQty > 0) {
        throw new Error(\`Insufficient stock for \${prod.name}\`);
      }
      
      subtotal += itemSubtotal;
      validItems.push({
        product_id: item.id,
        quantity: item.quantity,
        assigned_batches: assignedBatches
      });
    }

    const deliveryCharge = 50; 
    const discount = 0;
    const grandTotal = subtotal + deliveryCharge - discount;
    const orderNumber = \`ORD-\${Date.now().toString().slice(-6)}\`;

    // Real DB Insertion
    const { data: order, error: orderErr } = await supabaseAdmin.from('orders').insert({
       user_id: user.id, // Use authenticated user ID
       order_number: orderNumber,
       subtotal,
       delivery_charge: deliveryCharge,
       discount,
       grand_total: grandTotal,
       status: 'PENDING',
       payment_method: 'COD',
    }).select().single();
    if (orderErr) throw orderErr;

    // Insert Order Items and update stock 
    for (const vItem of validItems) {
      for (const b of vItem.assigned_batches) {
        await supabaseAdmin.from('order_items').insert({
          order_id: order.id,
          product_id: vItem.product_id,
          batch_id: b.batch_id,
          quantity: b.quantity,
          unit_price: b.unit_price
        });
        
        // Decrement stock
        // In a real production system we would use an RPC or Postgres function here to avoid race conditions.
        // Or we use atomic update by avoiding selecting first.
        // Supabase REST doesn't support atomic decrement directly via update without RPC, but we can call an RPC if created.
        // For now, decrement manually.
        const { data: currentBatch } = await supabaseAdmin.from('product_batches').select('stock_quantity').eq('id', b.batch_id).single();
        if (currentBatch) {
          await supabaseAdmin.from('product_batches').update({
            stock_quantity: currentBatch.stock_quantity - b.quantity
          }).eq('id', b.batch_id);
        }
      }
    }

    res.json({ order });

  } catch (error: any) {
    console.error('Checkout error:', error);
    res.status(400).json({ error: error.message || 'Failed to process checkout' });
  }
});
`;

// replace from `// POST /api/checkout` up to `// GET /api/orders/:id`
const startIndex = code.indexOf('// POST /api/checkout');
const endIndex = code.indexOf('// GET /api/orders/:id');

if (startIndex !== -1 && endIndex !== -1) {
  code = code.substring(0, startIndex) + newCheckout + "\n" + code.substring(endIndex);
  fs.writeFileSync('server/api.ts', code);
  console.log('Successfully patched checkout API');
} else {
  console.error('Could not find markers');
}
