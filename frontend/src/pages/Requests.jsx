import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import PageHeader from '../components/Common/PageHeader';
import Modal from '../components/Common/Modal';
import Button from '../components/Common/Button';
import RequestForm from '../components/Requests/RequestForm';
import { HiPlus, HiInbox, HiCheck, HiX } from 'react-icons/hi';

export default function Requests() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [modal, setModal] = useState(false);

  const canApprove = ['admin', 'manager'].includes(user?.role);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const { data } = await api.get('/requests');
      setRequests(data);
    } catch (err) { toast.error('Failed'); }
  };

  const handleAction = async (id, action) => {
    try {
      await api.put(`/requests/${id}/${action}`);
      toast.success(`Request ${action}d`);
      fetchData();
    } catch (err) { toast.error('Failed'); }
  };

  const statusBadge = (s) => {
    const styles = {
      pending: 'bg-amber-100 text-amber-700',
      approved: 'bg-emerald-100 text-emerald-700',
      rejected: 'bg-red-100 text-red-700',
      fulfilled: 'bg-blue-100 text-blue-700',
    };
    return `px-3 py-1 text-[10px] font-black rounded-full capitalize uppercase tracking-wide ${styles[s]}`;
  };

  const priorityBadge = (p) => {
    const styles = {
      high: 'bg-red-100 text-red-700',
      medium: 'bg-amber-100 text-amber-700',
      low: 'bg-blue-100 text-blue-700',
    };
    return `px-2.5 py-0.5 text-[10px] font-bold rounded-full uppercase ${styles[p]}`;
  };

  return (
    <div>
      <PageHeader title="Asset Requests" subtitle="Request new assets or manage approvals"
        action={<Button icon={HiPlus} onClick={() => setModal(true)}>New Request</Button>}
      />

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50/50">
              <tr>
                {['Requested By', 'Category', 'Description', 'Priority', 'Status', 'Date', 'Action'].map(h => (
                  <th key={h} className={`px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest ${h === 'Action' ? 'text-right' : 'text-left'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {requests.length === 0 ? (
                <tr><td colSpan="7" className="text-center py-16">
                  <div className="inline-flex flex-col items-center gap-2 text-gray-400">
                    <HiInbox size={40} />
                    <p className="text-sm font-medium">No requests yet</p>
                  </div>
                </td></tr>
              ) : requests.map(r => (
                <tr key={r.id} className="hover:bg-primary-light/30 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white flex items-center justify-center text-xs font-bold">
                        {r.user?.name?.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-secondary">{r.user?.name}</p>
                        <p className="text-xs text-gray-500">{r.user?.department}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 font-medium">{r.category?.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{r.request_description}</td>
                  <td className="px-6 py-4"><span className={priorityBadge(r.priority)}>{r.priority}</span></td>
                  <td className="px-6 py-4"><span className={statusBadge(r.status)}>{r.status}</span></td>
                  <td className="px-6 py-4 text-sm text-gray-500">{new Date(r.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-right">
                    {canApprove && r.status === 'pending' && (
                      <div className="flex justify-end gap-1">
                        <button onClick={() => handleAction(r.id, 'approve')}
                          className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition" title="Approve">
                          <HiCheck size={18} />
                        </button>
                        <button onClick={() => handleAction(r.id, 'reject')}
                          className="p-2 text-accent hover:bg-red-50 rounded-lg transition" title="Reject">
                          <HiX size={18} />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title="Request New Asset">
        <RequestForm onSuccess={() => { setModal(false); fetchData(); }} />
      </Modal>
    </div>
  );
}