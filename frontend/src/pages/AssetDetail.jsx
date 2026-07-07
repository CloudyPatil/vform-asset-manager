import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { HiArrowLeft, HiLocationMarker, HiCalendar, HiCurrencyRupee, HiShieldCheck } from 'react-icons/hi';

export default function AssetDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [asset, setAsset] = useState(null);

  useEffect(() => {
    api.get(`/assets/${id}`).then(r => setAsset(r.data)).catch(() => {});
  }, [id]);

  if (!asset) return <div className="text-center py-16 text-gray-400">Loading...</div>;

  return (
    <div>
      <button onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-primary font-bold text-sm mb-4 hover:gap-3 transition-all">
        <HiArrowLeft size={18} /> Back to Assets
      </button>

      {/* Header */}
      <div className="bg-gradient-to-br from-secondary via-primary-dark to-primary rounded-3xl p-8 text-white shadow-xl mb-6 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/5 rounded-full"></div>
        <div className="relative flex items-start gap-6">
          {asset.image_url ? (
            <img src={`${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000'}${asset.image_url}`} alt="" className="w-32 h-32 rounded-2xl object-cover border-4 border-white/20 shadow-2xl" />
          ) : (
            <div className="w-32 h-32 rounded-2xl bg-white/10 flex items-center justify-center text-5xl font-black backdrop-blur">
              {asset.name.charAt(0)}
            </div>
          )}
          <div className="flex-1">
            <p className="text-blue-200 text-sm font-mono font-bold">{asset.asset_code}</p>
            <h1 className="text-4xl font-black mt-1 tracking-tight">{asset.name}</h1>
            <p className="text-blue-100 mt-2 max-w-2xl">{asset.description || 'No description'}</p>
            <div className="flex gap-2 mt-4">
              <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-full text-xs font-bold uppercase">{asset.status}</span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-full text-xs font-bold uppercase">{asset.condition_status}</span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-full text-xs font-bold">{asset.category?.name}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { icon: HiLocationMarker, label: 'Location', value: asset.location || '—' },
          { icon: HiCalendar, label: 'Purchase Date', value: asset.purchase_date || '—' },
          { icon: HiCurrencyRupee, label: 'Cost', value: asset.purchase_cost ? `₹${asset.purchase_cost}` : '—' },
          { icon: HiShieldCheck, label: 'Warranty', value: asset.warranty_expiry || '—' },
        ].map((info, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="w-10 h-10 bg-primary-light rounded-xl flex items-center justify-center mb-3">
              <info.icon className="text-primary" size={20} />
            </div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wide">{info.label}</p>
            <p className="text-sm font-bold text-secondary mt-1">{info.value}</p>
          </div>
        ))}
      </div>

      {/* Assignment History */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="font-black text-secondary text-lg tracking-tight">Assignment History</h3>
        </div>
        <table className="w-full">
          <thead className="bg-slate-50/50">
            <tr>
              {['User', 'Assigned', 'Returned', 'Status', 'Notes'].map(h => (
                <th key={h} className="px-6 py-3 text-left text-[10px] font-black text-gray-500 uppercase tracking-widest">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {!asset.Assignments?.length ? (
              <tr><td colSpan="5" className="text-center py-8 text-gray-400 text-sm">No assignments yet</td></tr>
            ) : asset.Assignments.map(a => (
              <tr key={a.id} className="hover:bg-primary-light/30">
                <td className="px-6 py-3 text-sm font-medium text-secondary">{a.user?.name}</td>
                <td className="px-6 py-3 text-sm text-gray-600">{new Date(a.assigned_date).toLocaleDateString()}</td>
                <td className="px-6 py-3 text-sm text-gray-600">{a.actual_return_date ? new Date(a.actual_return_date).toLocaleDateString() : '—'}</td>
                <td className="px-6 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    a.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                    a.status === 'returned' ? 'bg-blue-100 text-blue-700' :
                    'bg-red-100 text-red-700'
                  }`}>{a.status}</span>
                </td>
                <td className="px-6 py-3 text-sm text-gray-500">{a.notes || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}