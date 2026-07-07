import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import PageHeader from '../components/Common/PageHeader';
import Modal from '../components/Common/Modal';
import Button from '../components/Common/Button';
import AssignmentForm from '../components/Assignments/AssignmentForm';
import { HiPlus, HiClipboardList, HiCheck } from 'react-icons/hi';

export default function Assignments() {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [filter, setFilter] = useState('');
  const [modal, setModal] = useState(false);

  const canEdit = ['admin', 'manager'].includes(user?.role);

  useEffect(() => { fetchData(); }, [filter]);

  const fetchData = async () => {
    try {
      const params = filter ? { status: filter } : {};
      const { data } = await api.get('/assignments', { params });
      setAssignments(data);
    } catch (err) { toast.error('Failed'); }
  };

  const handleReturn = async (id) => {
    if (!window.confirm('Mark this asset as returned?')) return;
    try {
      await api.put(`/assignments/${id}/return`);
      toast.success('Asset returned');
      fetchData();
    } catch (err) { toast.error('Failed'); }
  };

  const statusBadge = (status) => {
    const styles = {
      active: 'bg-emerald-100 text-emerald-700',
      returned: 'bg-blue-100 text-blue-700',
      overdue: 'bg-red-100 text-red-700',
    };
    return `px-3 py-1 text-[10px] font-black rounded-full capitalize uppercase tracking-wide ${styles[status]}`;
  };

  return (
    <div>
      <PageHeader title="Assignments" subtitle="Track asset allocations to staff"
        action={canEdit && <Button icon={HiPlus} onClick={() => setModal(true)}>New Assignment</Button>}
      />

      {/* Filter tabs */}
      <div className="bg-white rounded-2xl p-2 border border-gray-100 shadow-sm mb-6 inline-flex gap-1">
        {[
          { val: '', label: 'All' },
          { val: 'active', label: 'Active' },
          { val: 'returned', label: 'Returned' },
          { val: 'overdue', label: 'Overdue' },
        ].map(t => (
          <button key={t.val} onClick={() => setFilter(t.val)}
            className={`px-5 py-2 rounded-xl text-sm font-bold transition ${
              filter === t.val ? 'bg-primary text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
            }`}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50/50">
              <tr>
                {['Asset', 'Code', 'Assigned To', 'Dept', 'Assigned Date', 'Return By', 'Status', 'Action'].map(h => (
                  <th key={h} className={`px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest ${h === 'Action' ? 'text-right' : 'text-left'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {assignments.length === 0 ? (
                <tr><td colSpan="8" className="text-center py-16">
                  <div className="inline-flex flex-col items-center gap-2 text-gray-400">
                    <HiClipboardList size={40} />
                    <p className="text-sm font-medium">No assignments</p>
                  </div>
                </td></tr>
              ) : assignments.map(a => (
                <tr key={a.id} className="hover:bg-primary-light/30 transition">
                  <td className="px-6 py-4 text-sm font-bold text-secondary">{a.asset?.name}</td>
                  <td className="px-6 py-4 text-sm text-primary font-mono font-bold">{a.asset?.asset_code}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white flex items-center justify-center text-xs font-bold">
                        {a.user?.name?.charAt(0)}
                      </div>
                      <span className="text-sm text-gray-700 font-medium">{a.user?.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 font-medium">{a.user?.department || '—'}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{new Date(a.assigned_date).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{a.expected_return_date ? new Date(a.expected_return_date).toLocaleDateString() : '—'}</td>
                  <td className="px-6 py-4"><span className={statusBadge(a.status)}>{a.status}</span></td>
                  <td className="px-6 py-4 text-right">
                    {canEdit && a.status === 'active' && (
                      <button onClick={() => handleReturn(a.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition">
                        <HiCheck size={14} /> Return
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title="Create New Assignment" size="lg">
        <AssignmentForm onSuccess={() => { setModal(false); fetchData(); }} />
      </Modal>
    </div>
  );
}