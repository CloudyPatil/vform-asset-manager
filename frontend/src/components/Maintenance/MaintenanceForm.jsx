import { useEffect, useState } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import Button from '../Common/Button';

export default function MaintenanceForm({ onSuccess }) {
  const [form, setForm] = useState({ asset_id: '', issue_description: '', maintenance_date: '' });
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/assets').then(r => setAssets(r.data.assets)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/maintenance', form);
      toast.success('Reported!');
      onSuccess();
    } catch (err) { toast.error('Error'); }
    finally { setLoading(false); }
  };

  const input = "w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 font-medium";
  const label = "block text-[10px] font-black text-gray-600 mb-1.5 uppercase tracking-widest";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className={label}>Asset *</label>
        <select required value={form.asset_id} onChange={e => setForm({...form, asset_id: e.target.value})} className={input}>
          <option value="">Select asset</option>
          {assets.map(a => <option key={a.id} value={a.id}>{a.asset_code} — {a.name}</option>)}
        </select>
      </div>
      <div>
        <label className={label}>Issue Description *</label>
        <textarea required rows="4" value={form.issue_description}
          onChange={e => setForm({...form, issue_description: e.target.value})} className={input}
          placeholder="Describe the issue..." />
      </div>
      <div>
        <label className={label}>Date</label>
        <input type="date" value={form.maintenance_date}
          onChange={e => setForm({...form, maintenance_date: e.target.value})} className={input} />
      </div>
      <div className="flex justify-end pt-4 border-t border-gray-100">
        <Button type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Submit Report'}</Button>
      </div>
    </form>
  );
}