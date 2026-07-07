import { useState } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import Button from '../Common/Button';

export default function ResolveForm({ record, onSuccess }) {
  const [form, setForm] = useState({ cost: '', resolved_date: new Date().toISOString().slice(0, 10) });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put(`/maintenance/${record.id}/resolve`, form);
      toast.success('Resolved!');
      onSuccess();
    } catch (err) { toast.error('Error'); }
    finally { setLoading(false); }
  };

  const input = "w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 font-medium";
  const label = "block text-[10px] font-black text-gray-600 mb-1.5 uppercase tracking-widest";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <p className="text-sm font-bold text-secondary">{record?.asset?.name}</p>
        <p className="text-xs text-gray-600 mt-1">{record?.issue_description}</p>
      </div>
      <div>
        <label className={label}>Repair Cost (₹) *</label>
        <input type="number" step="0.01" required value={form.cost}
          onChange={e => setForm({...form, cost: e.target.value})} className={input} />
      </div>
      <div>
        <label className={label}>Resolved Date *</label>
        <input type="date" required value={form.resolved_date}
          onChange={e => setForm({...form, resolved_date: e.target.value})} className={input} />
      </div>
      <div className="flex justify-end pt-4 border-t border-gray-100">
        <Button type="submit" variant="success" disabled={loading}>{loading ? 'Saving...' : 'Mark Resolved'}</Button>
      </div>
    </form>
  );
}