import { useState } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import Button from '../Common/Button';

export default function AssetForm({ asset, categories, onSuccess }) {
  const [form, setForm] = useState({
    name: asset?.name || '',
    category_id: asset?.category_id || '',
    description: asset?.description || '',
    purchase_date: asset?.purchase_date || '',
    purchase_cost: asset?.purchase_cost || '',
    warranty_expiry: asset?.warranty_expiry || '',
    condition_status: asset?.condition_status || 'new',
    status: asset?.status || 'available',
    location: asset?.location || '',
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => v && fd.append(k, v));
      if (image) fd.append('image', image);

      if (asset) {
        await api.put(`/assets/${asset.id}`, fd);
        toast.success('Asset updated!');
      } else {
        await api.post('/assets', fd);
        toast.success('Asset created!');
      }
      onSuccess();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    } finally { setLoading(false); }
  };

  const input = "w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 font-medium transition";
  const label = "block text-[10px] font-black text-gray-600 mb-1.5 uppercase tracking-widest";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={label}>Asset Name *</label>
          <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className={input} />
        </div>
        <div>
          <label className={label}>Category *</label>
          <select required value={form.category_id} onChange={e => setForm({...form, category_id: e.target.value})} className={input}>
            <option value="">Select</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className={label}>Description</label>
        <textarea rows="2" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className={input} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={label}>Purchase Date</label>
          <input type="date" value={form.purchase_date} onChange={e => setForm({...form, purchase_date: e.target.value})} className={input} />
        </div>
        <div>
          <label className={label}>Purchase Cost (₹)</label>
          <input type="number" step="0.01" value={form.purchase_cost} onChange={e => setForm({...form, purchase_cost: e.target.value})} className={input} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={label}>Warranty Expiry</label>
          <input type="date" value={form.warranty_expiry} onChange={e => setForm({...form, warranty_expiry: e.target.value})} className={input} />
        </div>
        <div>
          <label className={label}>Location</label>
          <input value={form.location} onChange={e => setForm({...form, location: e.target.value})} className={input} placeholder="Floor 2, Warehouse" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={label}>Condition</label>
          <select value={form.condition_status} onChange={e => setForm({...form, condition_status: e.target.value})} className={input}>
            <option value="new">New</option><option value="good">Good</option>
            <option value="fair">Fair</option><option value="poor">Poor</option>
            <option value="damaged">Damaged</option>
          </select>
        </div>
        <div>
          <label className={label}>Status</label>
          <select value={form.status} onChange={e => setForm({...form, status: e.target.value})} className={input}>
            <option value="available">Available</option>
            <option value="maintenance">Maintenance</option>
            <option value="retired">Retired</option>
          </select>
        </div>
      </div>

      <div>
        <label className={label}>Image</label>
        <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])}
          className="w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-primary-light file:text-primary hover:file:bg-primary/20" />
      </div>

      <div className="flex justify-end pt-4 border-t border-gray-100">
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : asset ? 'Update Asset' : 'Create Asset'}
        </Button>
      </div>
    </form>
  );
}