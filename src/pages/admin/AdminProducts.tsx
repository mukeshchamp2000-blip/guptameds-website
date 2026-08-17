import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Archive, Activity, Trash2, Database, X, Upload } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const getAuthToken = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  return session?.access_token || localStorage.getItem('supabase.auth.token'); // Fallback for dev mode
};

export function AdminProducts() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [saving, setSaving] = useState(false);

  const [categories, setCategories] = useState<any[]>([]);

  const initialForm = {
    medicine_name: '',
    generic_name: '',
    brand_name: '',
    manufacturer: '',
    salt_composition: '',
    strength: '',
    dosage_form: '',
    pack_size: '',
    category_id: '',
    description: '',
    uses: '',
    side_effects: '',
    prescription_required: false,
    image_url: '',
    is_active: true
  };

  const [formData, setFormData] = useState<any>(initialForm);

  const fetchCategories = async () => {
    try {
      const token = await getAuthToken();
      const res = await fetch('/api/admin/categories', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      }
    } catch (err) {}
  };

  const fetchProducts = async () => {
    try {
      const token = await getAuthToken();
      const res = await fetch('/api/admin/products', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Failed to fetch products');
      const data = await res.json();
      setProducts(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  const handleEdit = (product: any) => {
    setEditingProduct(product);
    setFormData(product);
    setIsModalOpen(true);
  };

  const handleNew = () => {
    setEditingProduct(null);
    setFormData(initialForm);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const token = await getAuthToken();
      await fetch(`/api/admin/products/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchProducts();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const token = await getAuthToken();
      const url = editingProduct ? `/api/admin/products/${editingProduct.id}` : '/api/admin/products';
      const method = editingProduct ? 'PUT' : 'POST';

      // Parse JSON fields
      let parsedUses = formData.uses;
      if (typeof parsedUses === 'string' && parsedUses.trim() !== '') {
        try {
          parsedUses = JSON.parse(parsedUses);
        } catch (e) {
          parsedUses = parsedUses.split(',').map((s: string) => s.trim());
        }
      } else if (!parsedUses) {
        parsedUses = [];
      }
      
      let parsedSideEffects = formData.side_effects;
      if (typeof parsedSideEffects === 'string' && parsedSideEffects.trim() !== '') {
        try {
          parsedSideEffects = JSON.parse(parsedSideEffects);
        } catch (e) {
          parsedSideEffects = parsedSideEffects.split(',').map((s: string) => s.trim());
        }
      } else if (!parsedSideEffects) {
        parsedSideEffects = [];
      }

      const payload = {
        ...formData,
        category_id: formData.category_id || null, // Ensure empty string becomes null
        uses: parsedUses,
        side_effects: parsedSideEffects
      };

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error('Failed to save');
      setIsModalOpen(false);
      fetchProducts();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8">Loading products...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Products Master List</h1>
        <button onClick={handleNew} className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-emerald-700 flex items-center gap-2">
          <Plus className="w-5 h-5" /> New Product
        </button>
      </div>

      {error && <div className="bg-red-50 text-red-700 p-4 rounded-lg">{error}</div>}

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Medicine</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Brand / Mfg</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Form</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Rx</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {products.map(p => (
              <tr key={p.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    {p.image_url && <img src={p.image_url} alt="" className="w-8 h-8 rounded object-cover" />}
                    <div className="font-bold text-slate-900">{p.medicine_name}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{p.brand_name || p.manufacturer}</td>
                <td className="px-6 py-4 text-sm text-slate-500">{p.dosage_form}</td>
                <td className="px-6 py-4 text-sm text-slate-500">{p.prescription_required ? 'Yes' : 'No'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <a href={`/admin/products/${p.id}/batches`} className="text-blue-600 hover:text-blue-900 mr-4">Batches</a>
                  <button onClick={() => handleEdit(p)} className="text-emerald-600 hover:text-emerald-900 mr-4">Edit</button>
                  <button onClick={() => handleDelete(p.id)} className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6">
            <h2 className="text-xl font-bold mb-4">{editingProduct ? 'Edit Product' : 'New Product'}</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Medicine Name</label>
                  <input type="text" required value={formData.medicine_name} onChange={e => setFormData({...formData, medicine_name: e.target.value})} className="w-full border p-2 rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Generic Name</label>
                  <input type="text" value={formData.generic_name || ''} onChange={e => setFormData({...formData, generic_name: e.target.value})} className="w-full border p-2 rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Brand Name</label>
                  <input type="text" value={formData.brand_name || ''} onChange={e => setFormData({...formData, brand_name: e.target.value})} className="w-full border p-2 rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Manufacturer</label>
                  <input type="text" value={formData.manufacturer || ''} onChange={e => setFormData({...formData, manufacturer: e.target.value})} className="w-full border p-2 rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Salt Composition</label>
                  <input type="text" value={formData.salt_composition || ''} onChange={e => setFormData({...formData, salt_composition: e.target.value})} className="w-full border p-2 rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Strength</label>
                  <input type="text" value={formData.strength || ''} onChange={e => setFormData({...formData, strength: e.target.value})} className="w-full border p-2 rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Dosage Form (e.g. Tablet)</label>
                  <input type="text" value={formData.dosage_form || ''} onChange={e => setFormData({...formData, dosage_form: e.target.value})} className="w-full border p-2 rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Pack Size</label>
                  <input type="text" value={formData.pack_size || ''} onChange={e => setFormData({...formData, pack_size: e.target.value})} className="w-full border p-2 rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                  <select value={formData.category_id || ''} onChange={e => setFormData({...formData, category_id: e.target.value})} className="w-full border p-2 rounded">
                    <option value="">Select Category</option>
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                  <textarea rows={3} value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full border p-2 rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Uses (JSON array)</label>
                  <textarea rows={3} value={typeof formData.uses === 'string' ? formData.uses : JSON.stringify(formData.uses || [])} onChange={e => setFormData({...formData, uses: e.target.value})} className="w-full border p-2 rounded" placeholder='["Pain relief", "Fever"]' />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Side Effects (JSON array)</label>
                  <textarea rows={3} value={typeof formData.side_effects === 'string' ? formData.side_effects : JSON.stringify(formData.side_effects || [])} onChange={e => setFormData({...formData, side_effects: e.target.value})} className="w-full border p-2 rounded" placeholder='["Nausea", "Dizziness"]' />
                </div>
              </div>
              
              <div className="flex items-center gap-2 mt-4">
                <input type="checkbox" id="rx" checked={formData.prescription_required} onChange={e => setFormData({...formData, prescription_required: e.target.checked})} />
                <label htmlFor="rx" className="text-sm font-medium">Prescription Required</label>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded font-medium">Cancel</button>
                <button type="submit" disabled={saving} className="px-4 py-2 bg-emerald-600 text-white rounded font-medium disabled:opacity-50">
                  {saving ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
