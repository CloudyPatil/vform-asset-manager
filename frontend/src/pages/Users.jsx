import { useEffect, useState } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';
import PageHeader from '../components/Common/PageHeader';
import Modal from '../components/Common/Modal';
import Button from '../components/Common/Button';
import UserForm from '../components/Users/UserForm';
import { HiPlus, HiPencil, HiTrash, HiSearch, HiUsers } from 'react-icons/hi';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState({ open: false, user: null });

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/users');
      setUsers(data);
    } catch (err) { toast.error('Failed'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await api.delete(`/users/${id}`);
      toast.success('Deleted');
      fetchUsers();
    } catch (err) { toast.error('Delete failed'); }
  };

  const filtered = users.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase()) ||
    u.employee_id?.toLowerCase().includes(search.toLowerCase())
  );

  const roleBadge = (role) => {
    const styles = {
      admin: 'bg-red-100 text-red-700',
      manager: 'bg-purple-100 text-purple-700',
      staff: 'bg-blue-100 text-blue-700',
    };
    return `px-3 py-1 text-[10px] font-black rounded-full capitalize uppercase tracking-wide ${styles[role]}`;
  };

  return (
    <div>
      <PageHeader title="Staff Management" subtitle="Manage employees and their access"
        action={<Button icon={HiPlus} onClick={() => setModal({ open: true, user: null })}>Add Staff</Button>}
      />

      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm mb-6">
        <div className="relative">
          <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input type="text" placeholder="Search by name, email, or employee ID..." value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 font-medium" />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50/50">
              <tr>
                {['Employee', 'Emp ID', 'Email', 'Department', 'Phone', 'Role', 'Actions'].map(h => (
                  <th key={h} className={`px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest ${h === 'Actions' ? 'text-right' : 'text-left'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.length === 0 ? (
                <tr><td colSpan="7" className="text-center py-16">
                  <div className="inline-flex flex-col items-center gap-2 text-gray-400">
                    <HiUsers size={40} />
                    <p className="text-sm font-medium">No users found</p>
                  </div>
                </td></tr>
              ) : filtered.map(u => (
                <tr key={u.id} className="hover:bg-primary-light/30 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark text-white flex items-center justify-center font-black shadow-md">
                        {u.name?.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-sm font-bold text-secondary">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-mono text-gray-600 font-bold">{u.employee_id || '—'}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 font-medium">{u.email}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 font-medium">{u.department || '—'}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 font-medium">{u.phone || '—'}</td>
                  <td className="px-6 py-4"><span className={roleBadge(u.role)}>{u.role}</span></td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => setModal({ open: true, user: u })}
                        className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition"><HiPencil size={18} /></button>
                      <button onClick={() => handleDelete(u.id)}
                        className="p-2 text-accent hover:bg-red-50 rounded-lg transition"><HiTrash size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modal.open} onClose={() => setModal({ open: false, user: null })}
        title={modal.user ? 'Edit Staff' : 'Add New Staff'}>
        <UserForm user={modal.user}
          onSuccess={() => { setModal({ open: false, user: null }); fetchUsers(); }} />
      </Modal>
    </div>
  );
}