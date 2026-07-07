import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  HiCube, HiCheckCircle, HiClipboardList, HiCog,
  HiUsers, HiExclamation, HiInbox, HiShieldCheck, HiTrendingUp, HiArrowRight
} from 'react-icons/hi';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const COLORS = ['#1E5FD9', '#10B981', '#F59E0B', '#E63946', '#8B5CF6'];

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [chartData, setChartData] = useState([]);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [s, r] = await Promise.all([
        api.get('/dashboard/stats'),
        api.get('/dashboard/recent-assignments')
      ]);
      setStats(s.data);
      setRecent(r.data);
      setChartData([
        { name: 'Available', value: s.data.available },
        { name: 'Assigned', value: s.data.assigned },
        { name: 'Maintenance', value: s.data.maintenance },
      ]);
    } catch (err) { console.error(err); }
  };

  const statCards = [
    { label: 'Total Assets', value: stats?.totalAssets || 0, icon: HiCube, gradient: 'from-blue-500 to-primary-dark', trend: '+12%' },
    { label: 'Available', value: stats?.available || 0, icon: HiCheckCircle, gradient: 'from-emerald-500 to-green-600', trend: '+5%' },
    { label: 'Assigned', value: stats?.assigned || 0, icon: HiClipboardList, gradient: 'from-amber-500 to-orange-500', trend: '+8%' },
    { label: 'Maintenance', value: stats?.maintenance || 0, icon: HiCog, gradient: 'from-red-500 to-accent', trend: '-2%' },
  ];

  const alertCards = [
    { label: 'Pending Requests', value: stats?.pendingRequests || 0, icon: HiInbox, color: 'from-blue-500/10 to-blue-500/5 border-blue-200 text-blue-600' },
    { label: 'Overdue Returns', value: stats?.overdueCount || 0, icon: HiExclamation, color: 'from-red-500/10 to-red-500/5 border-red-200 text-red-600' },
    { label: 'Warranty Expiring', value: stats?.warrantyExpiring || 0, icon: HiShieldCheck, color: 'from-amber-500/10 to-amber-500/5 border-amber-200 text-amber-600' },
    { label: 'Total Staff', value: stats?.totalUsers || 0, icon: HiUsers, color: 'from-purple-500/10 to-purple-500/5 border-purple-200 text-purple-600' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-br from-secondary via-primary-dark to-primary rounded-3xl p-8 text-white shadow-2xl shadow-primary/20 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-white/5 rounded-full blob"></div>
        <div className="absolute right-40 bottom-0 w-64 h-64 bg-accent/30 rounded-full blur-3xl blob blob-2"></div>
        <div className="absolute -left-10 bottom-10 w-40 h-40 bg-blue-400/20 rounded-full blur-2xl blob blob-3"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur border border-white/20 rounded-full mb-3">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-xs font-bold tracking-widest uppercase">{new Date().toLocaleDateString('en-IN', { weekday: 'long' })}</span>
            </div>
            <h1 className="text-4xl font-black mb-2 tracking-tight">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
            <p className="text-blue-100 text-base font-medium">Here's what's happening with your assets today.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="glass rounded-2xl p-4 border border-white/20">
              <p className="text-xs text-blue-200 font-semibold uppercase tracking-wide">Today</p>
              <p className="text-2xl font-black mt-1">{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 card-hover relative overflow-hidden group">
            <div className={`absolute -right-8 -top-8 w-32 h-32 bg-gradient-to-br ${s.gradient} opacity-10 rounded-full group-hover:opacity-20 transition`}></div>
            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${s.gradient} shadow-lg`}>
                  <s.icon className="text-white" size={22} />
                </div>
                <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                  <HiTrendingUp size={12} />{s.trend}
                </span>
              </div>
              <p className="text-gray-500 text-sm font-semibold mb-1">{s.label}</p>
              <p className="stat-num text-4xl font-black tracking-tight">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Alert Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {alertCards.map((a, i) => (
          <div key={i} className={`bg-gradient-to-br ${a.color} rounded-2xl p-5 border card-hover`}>
            <div className="flex items-center justify-between mb-3">
              <a.icon size={28} />
              <span className="text-3xl font-black">{a.value}</span>
            </div>
            <p className="text-xs font-bold uppercase tracking-wide opacity-80">{a.label}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Pie Chart */}
        <div className="lg:col-span-1 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="mb-4">
            <h3 className="font-black text-secondary text-lg tracking-tight">Asset Distribution</h3>
            <p className="text-xs text-gray-500 mt-1 font-medium">Current status overview</p>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={chartData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} 
                paddingAngle={4} dataKey="value">
                {chartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
              <Legend iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="mb-4">
            <h3 className="font-black text-secondary text-lg tracking-tight">Company Overview</h3>
            <p className="text-xs text-gray-500 mt-1 font-medium">Key metrics at a glance</p>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={[
              { name: 'Assets', value: stats?.totalAssets || 0 },
              { name: 'Staff', value: stats?.totalUsers || 0 },
              { name: 'Assigned', value: stats?.assigned || 0 },
              { name: 'Available', value: stats?.available || 0 },
              { name: 'Maintenance', value: stats?.maintenance || 0 },
            ]}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E5FD9" stopOpacity={1}/>
                  <stop offset="100%" stopColor="#1848A8" stopOpacity={0.6}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="name" style={{ fontSize: '12px', fontWeight: 600 }} axisLine={false} tickLine={false} />
              <YAxis style={{ fontSize: '12px' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
              <Bar dataKey="value" fill="url(#barGradient)" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="font-black text-secondary text-lg tracking-tight">Recent Assignments</h3>
            <p className="text-xs text-gray-500 mt-1 font-medium">Latest asset allocations to staff</p>
          </div>
          <button className="flex items-center gap-1.5 text-xs text-primary font-bold hover:gap-2.5 transition-all">
            View all <HiArrowRight size={14} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50/50">
              <tr>
                {['Asset', 'Code', 'Assigned To', 'Department', 'Date', 'Status'].map(h => (
                  <th key={h} className="px-6 py-3 text-left text-[10px] font-black text-gray-500 uppercase tracking-widest">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recent.length === 0 ? (
                <tr><td colSpan="6" className="px-6 py-16 text-center">
                  <div className="inline-flex flex-col items-center gap-2 text-gray-400">
                    <HiInbox size={40} />
                    <p className="text-sm font-medium">No recent assignments yet</p>
                  </div>
                </td></tr>
              ) : recent.map((r) => (
                <tr key={r.id} className="hover:bg-primary-light/30 transition">
                  <td className="px-6 py-4 text-sm font-bold text-secondary">{r.asset?.name}</td>
                  <td className="px-6 py-4 text-sm text-primary font-mono font-bold">{r.asset?.asset_code}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white flex items-center justify-center text-xs font-bold">
                        {r.user?.name?.charAt(0)}
                      </div>
                      <span className="text-sm text-gray-700 font-medium">{r.user?.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 font-medium">{r.user?.department || '—'}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{new Date(r.assigned_date).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 text-[10px] font-black rounded-full uppercase tracking-wide ${
                      r.status === 'active' ? 'bg-emerald-100 text-emerald-700'
                      : r.status === 'returned' ? 'bg-blue-100 text-blue-700'
                      : 'bg-red-100 text-red-700'
                    }`}>{r.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}