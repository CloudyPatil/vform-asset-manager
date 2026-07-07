import { useEffect, useState } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import Button from '../Common/Button';

export default function AssignmentForm({ onSuccess }) {
  const [form, setForm] = useState({ asset_id: '', user_id: '', expected_return_date: '', notes: '' });
  const [assets, setAssets] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [a, u] = await Promise.all([
          api.get('/assets', { params: { status: 'available' } }),
          api.get('/users'),
        ]);
        setAssets(a.data.assets);
        setUsers(u.data.filter(x => x.role === 'staff' || x.role === 'manager'));
      } catch (err) { console.error(err); }
    })();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/assignments', form);
      toast.success('Assignment created!');
      onSuccess();
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
    finally { setLoading(false); }
  };

  const input = "w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 font-medium";
  const label = "block text-[10px] font-black text-gray-600 mb-1.5 uppercase tracking-widest";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className={label}>Select Asset *</label>
        <select required value={form.asset_id} onChange={e => setForm({...form, asset_id: e.target.value})} className={input}>
          <option value="">Choose available asset</option>
          {assets.map(a => <option key={a.id} value={a.id}>{a.asset_code} — {a.name}</option>)}
        </select>
      </div>

      <div>
        <label className={label}>Assign To *</label>
        <select required value={form.user_id} onChange={e => setForm({...form, user_id: e.target.value})} className={input}>
          <option value="">Choose staff member</option>
          {users.map(u => <option key={u.id} value={u.id}>{u.name} ({u.employee_id}) — {u.department}</option>)}
        </select>
      </div>

      <div>
        <label className={label}>Expected Return Date</label>
        <input type="date" value={form.expected_return_date} onChange={e => setForm({...form, expected_return_date: e.target.value})} className={input} />
      </div>

      <div>
        <label className={label}>Notes</label>
        <textarea rows="3" value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} className={input} placeholder="Any additional notes..." />
      </div>

      <div className="flex justify-end pt-4 border-t border-gray-100">
        <Button type="submit" disabled={loading}>{loading ? 'Assigning...' : 'Assign Asset'}</Button>
      </div>
    </form>
  );
}