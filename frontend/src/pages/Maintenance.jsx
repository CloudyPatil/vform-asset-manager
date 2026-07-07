import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import PageHeader from '../components/Common/PageHeader';
import Modal from '../components/Common/Modal';
import Button from '../components/Common/Button';
import MaintenanceForm from '../components/Maintenance/MaintenanceForm';
import ResolveForm from '../components/Maintenance/ResolveForm';
import { HiPlus, HiCog, HiCheckCircle } from 'react-icons/hi';

export default function Maintenance() {
  const { user } = useAuth();
  const [records, setRecords] = useState([]);
  const [modal, setModal] = useState(false);
  const [resolveModal, setResolveModal] = useState({ open: false, record: null });

  const canEdit = ['admin', 'manager'].includes(user?.role);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const { data } = await api.get('/maintenance');
      setRecords(data);
    } catch (err) { toast.error('Failed'); }
  };

  const statusBadge = (s) => {
    const styles = {
      pending: 'bg-amber-100 text-amber-700',
      in_progress: 'bg-blue-100 text-blue-700',
      completed: 'bg-emerald-100 text-emerald-700',
    };
    return `px-3 py-1 text-[10px] font-black rounded-full capitalize uppercase tracking-wide ${styles[s]}`;
  };

  return (
    <div>
      <PageHeader title="Maintenance" subtitle="Track asset repairs and service records"
        action={<Button icon={HiPlus} onClick={() => setModal(true)}>Report Issue</Button>}
      />

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50/50">
              <tr>
                {['Asset', 'Issue', 'Reported By', 'Date', 'Cost', 'Status', 'Action'].map(h => (
                  <th key={h} className={`px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest ${h === 'Action' ? 'text-right' : 'text-left'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {records.length === 0 ? (
                <tr><td colSpan="7" className="text-center py-16">
                  <div className="inline-flex flex-col items-center gap-2 text-gray-400">
                    <HiCog size={40} />
                    <p className="text-sm font-medium">No maintenance records</p>
                  </div>
                </td></tr>
              ) : records.map(r => (
                <tr key={r.id} className="hover:bg-primary-light/30 transition">
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-bold text-secondary">{r.asset?.name}</p>
                      <p className="text-xs text-primary font-mono">{r.asset?.asset_code}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{r.issue_description}</td>
                  <td className="px-6 py-4 text-sm text-gray-700 font-medium">{r.reportedBy?.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{r.maintenance_date ? new Date(r.maintenance_date).toLocaleDateString() : '—'}</td>
                  <td className="px-6 py-4 text-sm font-bold text-gray-700">{r.cost ? `₹${r.cost}` : '—'}</td>
                  <td className="px-6 py-4"><span className={statusBadge(r.status)}>{r.status.replace('_', ' ')}</span></td>
                  <td className="px-6 py-4 text-right">
                    {canEdit && r.status !== 'completed' && (
                      <button onClick={() => setResolveModal({ open: true, record: r })}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition">
                        <HiCheckCircle size={14} /> Resolve
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title="Report Maintenance Issue">
        <MaintenanceForm onSuccess={() => { setModal(false); fetchData(); }} />
      </Modal>
      <Modal isOpen={resolveModal.open} onClose={() => setResolveModal({ open: false, record: null })} title="Resolve Maintenance">
        <ResolveForm record={resolveModal.record}
          onSuccess={() => { setResolveModal({ open: false, record: null }); fetchData(); }} />
      </Modal>
    </div>
  );
}