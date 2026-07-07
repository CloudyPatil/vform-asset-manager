import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import PageHeader from '../components/Common/PageHeader';
import Modal from '../components/Common/Modal';
import Button from '../components/Common/Button';
import AssetForm from '../components/Assets/AssetForm';
import { HiPlus, HiSearch, HiPencil, HiTrash, HiEye, HiCube } from 'react-icons/hi';

export default function Assets() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [assets, setAssets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({ search: '', category: '', status: '' });
  const [modal, setModal] = useState({ open: false, asset: null });
  const [loading, setLoading] = useState(true);

  const canEdit = ['admin', 'manager'].includes(user?.role);

  useEffect(() => { fetchCategories(); }, []);
  useEffect(() => { fetchAssets(); }, [filters]);

  const fetchAssets = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.category) params.category = filters.category;
      if (filters.status) params.status = filters.status;
      const { data } = await api.get('/assets', { params });
      setAssets(data.assets);
    } catch (err) { toast.error('Failed to load'); }
    finally { setLoading(false); }
  };

  const fetchCategories = async () => {
    try {
      const { data } = await api.get('/categories');
      setCategories(data);
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this asset?')) return;
    try {
      await api.delete(`/assets/${id}`);
      toast.success('Deleted');
      fetchAssets();
    } catch (err) { toast.error('Delete failed'); }
  };

  const statusBadge = (status) => {
    const styles = {
      available: 'bg-emerald-100 text-emerald-700',
      assigned: 'bg-blue-100 text-blue-700',
      maintenance: 'bg-amber-100 text-amber-700',
      retired: 'bg-gray-100 text-gray-700',
    };
    return `px-3 py-1 text-[10px] font-black rounded-full capitalize uppercase tracking-wide ${styles[status] || 'bg-gray-100'}`;
  };

  return (
    <div>
      <PageHeader
        title="Assets"
        subtitle="Manage all company assets and inventory"
        action={canEdit && (
          <Button icon={HiPlus} onClick={() => setModal({ open: true, asset: null })}>
            Add New Asset
          </Button>
        )}
      />

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm mb-6 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search assets by name..."
            value={filters.search}
            onChange={e => setFilters({ ...filters, search: e.target.value })}
            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 font-medium"
          />
        </div>
        <select value={filters.category} onChange={e => setFilters({ ...filters, category: e.target.value })}
          className="px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary min-w-[160px] font-medium">
          <option value="">All Categories</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={filters.status} onChange={e => setFilters({ ...filters, status: e.target.value })}
          className="px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary min-w-[140px] font-medium">
          <option value="">All Status</option>
          <option value="available">Available</option>
          <option value="assigned">Assigned</option>
          <option value="maintenance">Maintenance</option>
          <option value="retired">Retired</option>
        </select>
      </div>

      {/* Assets Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50/50">
              <tr>
                {['Asset Code', 'Name', 'Category', 'Condition', 'Status', 'Location', 'Actions'].map(h => (
                  <th key={h} className={`px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest ${h === 'Actions' ? 'text-right' : 'text-left'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan="7" className="text-center py-16 text-gray-400">Loading...</td></tr>
              ) : assets.length === 0 ? (
                <tr><td colSpan="7" className="text-center py-16">
                  <div className="inline-flex flex-col items-center gap-2 text-gray-400">
                    <HiCube size={40} />
                    <p className="text-sm font-medium">No assets found</p>
                  </div>
                </td></tr>
              ) : assets.map(a => (
                <tr key={a.id} className="hover:bg-primary-light/30 transition">
                  <td className="px-6 py-4 text-sm font-mono text-primary font-black">{a.asset_code}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {a.image_url ? (
                        <img src={`${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000'}${a.image_url}`} alt="" className="w-11 h-11 rounded-xl object-cover border-2 border-gray-100 shadow-sm" />
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-light to-white flex items-center justify-center text-primary font-black border border-primary/10">
                          {a.name.charAt(0)}
                        </div>
                      )}
                      <span className="text-sm font-bold text-secondary">{a.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 font-medium">{a.category?.name || '—'}</td>
                  <td className="px-6 py-4 text-sm capitalize font-semibold text-gray-700">{a.condition_status}</td>
                  <td className="px-6 py-4"><span className={statusBadge(a.status)}>{a.status}</span></td>
                  <td className="px-6 py-4 text-sm text-gray-500 font-medium">{a.location || '—'}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => navigate(`/assets/${a.id}`)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"><HiEye size={18} /></button>
                      {canEdit && (
                        <>
                          <button onClick={() => setModal({ open: true, asset: a })}
                            className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition"><HiPencil size={18} /></button>
                          <button onClick={() => handleDelete(a.id)}
                            className="p-2 text-accent hover:bg-red-50 rounded-lg transition"><HiTrash size={18} /></button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modal.open} onClose={() => setModal({ open: false, asset: null })}
        title={modal.asset ? 'Edit Asset' : 'Add New Asset'} size="lg">
        <AssetForm asset={modal.asset} categories={categories}
          onSuccess={() => { setModal({ open: false, asset: null }); fetchAssets(); }} />
      </Modal>
    </div>
  );
}