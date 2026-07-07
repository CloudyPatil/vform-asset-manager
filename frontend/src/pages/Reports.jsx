import { useEffect, useState } from 'react';
import api from '../services/api';
import PageHeader from '../components/Common/PageHeader';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { HiCurrencyRupee, HiCube, HiTrendingUp } from 'react-icons/hi';

const COLORS = ['#1E5FD9', '#10B981', '#F59E0B', '#E63946', '#8B5CF6', '#EC4899'];

export default function Reports() {
  const [data, setData] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const [r, s] = await Promise.all([
          api.get('/reports/summary'),
          api.get('/dashboard/stats'),
        ]);
        setData(r.data);
        setStats(s.data);
      } catch (err) { console.error(err); }
    })();
  }, []);

  const catData = data?.byCategory?.map(c => ({
    name: c.category?.name || 'Uncategorized',
    value: parseInt(c.dataValues?.count || c.count),
  })) || [];

  return (
    <div>
      <PageHeader title="Reports & Analytics" subtitle="Insights into your asset operations" />

      {/* Highlight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        <div className="bg-gradient-to-br from-primary via-primary-dark to-secondary rounded-2xl p-6 text-white shadow-xl shadow-primary/20 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full"></div>
          <HiCube size={30} className="mb-3 relative" />
          <p className="text-blue-100 text-xs font-bold uppercase tracking-widest relative">Total Assets</p>
          <p className="text-4xl font-black mt-2 relative">{stats?.totalAssets || 0}</p>
        </div>

        <div className="bg-gradient-to-br from-emerald-500 to-green-700 rounded-2xl p-6 text-white shadow-xl shadow-emerald-500/20 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full"></div>
          <HiTrendingUp size={30} className="mb-3 relative" />
          <p className="text-emerald-100 text-xs font-bold uppercase tracking-widest relative">Utilization Rate</p>
          <p className="text-4xl font-black mt-2 relative">
            {stats?.totalAssets ? Math.round((stats.assigned / stats.totalAssets) * 100) : 0}%
          </p>
        </div>

        <div className="bg-gradient-to-br from-accent to-red-700 rounded-2xl p-6 text-white shadow-xl shadow-accent/20 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full"></div>
          <HiCurrencyRupee size={30} className="mb-3 relative" />
          <p className="text-red-100 text-xs font-bold uppercase tracking-widest relative">Maintenance Cost</p>
          <p className="text-4xl font-black mt-2 relative">₹{data?.maintenanceCost?.dataValues?.total || data?.maintenanceCost?.total || 0}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-black text-secondary text-lg tracking-tight mb-4">Assets by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={catData} cx="50%" cy="50%" innerRadius={60} outerRadius={110} paddingAngle={4} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {catData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-black text-secondary text-lg tracking-tight mb-4">Category Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={catData}>
              <defs>
                <linearGradient id="rGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E5FD9" />
                  <stop offset="100%" stopColor="#1848A8" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="name" style={{ fontSize: '11px', fontWeight: 600 }} />
              <YAxis style={{ fontSize: '11px' }} />
              <Tooltip />
              <Bar dataKey="value" fill="url(#rGrad)" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}