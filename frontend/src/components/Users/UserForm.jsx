import { useState } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import Button from '../Common/Button';

export default function UserForm({ user, onSuccess }) {
  const [form, setForm] = useState({
    name: user?.name || '', email: user?.email || '', password: '',
    employee_id: user?.employee_id || '', department: user?.department || '',
    phone: user?.phone || '', role: user?.role || 'staff',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (user) {
        await api.put(`/users/${user.id}`, form);
        toast.success('Updated');
      } else {
        await api.post('/auth/register', form);
        toast.success('Created');
      }
      onSuccess();
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
    finally { setLoading(false); }
  };

  const input = "w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 font-medium transition";
  const label = "block text-[10px] font-black text-gray-600 mb-1.5 uppercase tracking-widest";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={label}>Full Name *</label>
          <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className={input} />
        </div>
        <div>
          <label className={label}>Employee ID *</label>
          <input required value={form.employee_id} onChange={e => setForm({...form, employee_id: e.target.value})} className={input} placeholder="VF001" />
        </div>
      </div>

      <div>
        <label className={label}>Email *</label>
        <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} className={input} />
      </div>

      {!user && (
        <div>
          <label className={label}>Password *</label>
          <input type="password" required value={form.password} onChange={e => setForm({...form, password: e.target.value})} className={input} />
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={label}>Department</label>
          <input value={form.department} onChange={e => setForm({...form, department: e.target.value})} className={input} placeholder="Production, IT, HR" />
        </div>
        <div>
          <label className={label}>Phone</label>
          <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className={input} />
        </div>
      </div>

      <div>
        <label className={label}>Role *</label>
        <select value={form.role} onChange={e => setForm({...form, role: e.target.value})} className={input}>
          <option value="staff">Staff</option>
          <option value="manager">Manager</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <div className="flex justify-end pt-4 border-t border-gray-100">
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : user ? 'Update User' : 'Create User'}
        </Button>
      </div>
    </form>
  );
}