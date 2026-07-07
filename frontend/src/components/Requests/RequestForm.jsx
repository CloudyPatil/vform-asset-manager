import { useEffect, useState } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import Button from '../Common/Button';

export default function RequestForm({ onSuccess }) {
  const [form, setForm] = useState({ category_id: '', request_description: '', priority: 'medium' });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/categories').then(r => setCategories(r.data)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/requests', form);
      toast.success('Request submitted!');
      onSuccess();
    } catch (err) { toast.error('Error'); }
    finally { setLoading(false); }
  };

  const input = "w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 font-medium";
  const label = "block text-[10px] font-black text-gray-600 mb-1.5 uppercase tracking-widest";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className={label}>Category *</label>
        <select required value={form.category_id} onChange={e => setForm({...form, category_id: e.target.value})} className={input}>
          <option value="">Select category</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <div>
        <label className={label}>Description *</label>
        <textarea required rows="4" value={form.request_description}
          onChange={e => setForm({...form, request_description: e.target.value})} className={input}
          placeholder="Why do you need this asset?" />
      </div>
      <div>
        <label className={label}>Priority *</label>
        <select value={form.priority} onChange={e => setForm({...form, priority: e.target.value})} className={input}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <div className="flex justify-end pt-4 border-t border-gray-100">
        <Button type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Submit Request'}</Button>
      </div>
    </form>
  );
}