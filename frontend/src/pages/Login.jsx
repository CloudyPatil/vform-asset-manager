import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { toast } from 'react-toastify';
import { HiMail, HiLockClosed, HiEye, HiEyeOff, HiArrowRight, HiOfficeBuilding, HiUsers, HiShieldCheck } from 'react-icons/hi';
import { FaCircle } from 'react-icons/fa';

export default function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', name: '', employee_id: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isSignup) {
        await api.post('/auth/register', { ...form, role: 'admin' });
        toast.success('Admin account created! Please login.');
        setIsSignup(false);
      } else {
        const { data } = await api.post('/auth/login', { email: form.email, password: form.password });
        login(data.user, data.token);
        toast.success(`Welcome back, ${data.user.name.split(' ')[0]}!`);
        navigate('/dashboard');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex animated-bg relative overflow-hidden">
      
      {/* Floating decorative blobs */}
      <div className="absolute top-20 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl blob"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl blob blob-2"></div>
      <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-indigo-300/20 rounded-full blur-3xl blob blob-3"></div>

      {/* Top Info Bar */}
      <div className="absolute top-0 left-0 right-0 bg-secondary/95 backdrop-blur-lg text-white px-8 py-2.5 flex items-center justify-between text-xs z-20">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <HiMail size={14} className="text-blue-300" />
            <span>admin@vform.in</span>
          </div>
          <div className="flex items-center gap-2 border-l border-white/10 pl-6">
            <span className="text-blue-300">📞</span>
            <span>+91-8657533268</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-blue-300">📍</span>
          <span>Turbhe, Navi Mumbai</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full flex items-center justify-center px-6 pt-16">
        <div className="w-full max-w-7xl grid lg:grid-cols-5 gap-12 items-center">
          
          {/* Left - Brand/Hero (3/5) */}
          <div className="lg:col-span-3 hidden lg:block fade-in-up">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-12">
              <div className="w-14 h-14 bg-white shadow-xl shadow-primary/20 rounded-2xl flex items-center justify-center border border-primary/10">
                <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
                  <path d="M4 4L12 20L20 4" stroke="#1E5FD9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="18" cy="6" r="2" fill="#E63946"/>
                </svg>
              </div>
              <div>
                <p className="font-black text-2xl text-secondary tracking-tight">Vform</p>
                <p className="text-xs text-gray-500 font-medium -mt-1">Tecnopacks Ltd.</p>
              </div>
            </div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/60 backdrop-blur border border-primary/20 rounded-full mb-6 shadow-sm">
              <FaCircle className="text-accent animate-pulse" size={8} />
              <span className="text-xs font-bold text-secondary tracking-widest uppercase">Enterprise Portal</span>
            </div>

            <h1 className="text-6xl xl:text-7xl font-black text-secondary leading-[1.05] tracking-tight mb-6">
              Asset<br />
              <span className="bg-gradient-to-r from-primary via-primary-dark to-secondary bg-clip-text text-transparent">
                Management
              </span><br />
              <span className="text-4xl xl:text-5xl font-bold text-gray-600">Reimagined.</span>
            </h1>

            <p className="text-gray-600 text-lg leading-relaxed max-w-xl mb-10">
              Track, assign, and manage every asset across all departments with our next-generation platform built for Vform Tecnopacks.
            </p>

            {/* Feature stats */}
            <div className="grid grid-cols-3 gap-4 max-w-2xl">
              {[
                { icon: HiOfficeBuilding, val: '500+', label: 'Assets Managed', color: 'text-primary', bg: 'bg-blue-50' },
                { icon: HiUsers, val: '200+', label: 'Active Staff', color: 'text-accent', bg: 'bg-red-50' },
                { icon: HiShieldCheck, val: '99.9%', label: 'Uptime', color: 'text-emerald-600', bg: 'bg-emerald-50' },
              ].map((s, i) => (
                <div key={i} className="glass rounded-2xl p-5 card-hover">
                  <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
                    <s.icon className={s.color} size={20} />
                  </div>
                  <p className="stat-num font-black text-3xl">{s.val}</p>
                  <p className="text-gray-500 text-xs mt-1 font-semibold">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Form Card (2/5) */}
          <div className="lg:col-span-2 fade-in-up" style={{ animationDelay: '0.15s' }}>
            
            {/* Mobile Logo */}
            <div className="lg:hidden flex justify-center mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white shadow-lg rounded-xl flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
                    <path d="M4 4L12 20L20 4" stroke="#1E5FD9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="18" cy="6" r="2" fill="#E63946"/>
                  </svg>
                </div>
                <div>
                  <p className="font-black text-xl text-secondary">Vform</p>
                  <p className="text-[10px] text-gray-500 -mt-1">Tecnopacks Ltd.</p>
                </div>
              </div>
            </div>

            <div className="glass rounded-3xl shadow-2xl shadow-primary/10 p-8 border border-white/40">
              {/* Header */}
              <div className="mb-8">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-light rounded-full mb-4">
                  <FaCircle className="text-primary" size={6} />
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
                    {isSignup ? 'First-Time Setup' : 'Secure Login'}
                  </span>
                </div>
                <h2 className="text-3xl font-black text-secondary tracking-tight">
                  {isSignup ? 'Create Admin' : 'Welcome Back'}
                </h2>
                <p className="text-gray-500 text-sm mt-1.5">
                  {isSignup ? 'Set up your first admin account' : 'Sign in to continue to your portal'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {isSignup && (
                  <>
                    <FormInput label="Full Name" icon={HiUsers} type="text" value={form.name}
                      onChange={v => setForm({...form, name: v})} placeholder="Rahul Sharma" required />
                    <FormInput label="Employee ID" icon={HiOfficeBuilding} type="text" value={form.employee_id}
                      onChange={v => setForm({...form, employee_id: v})} placeholder="VF001" required />
                  </>
                )}

                <FormInput label="Email Address" icon={HiMail} type="email" value={form.email}
                  onChange={v => setForm({...form, email: v})} placeholder="you@vform.in" required />

                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Password</label>
                  <div className="relative group">
                    <HiLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition" size={18} />
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={form.password}
                      onChange={e => setForm({ ...form, password: e.target.value })}
                      className="w-full pl-12 pr-12 py-3.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition font-medium"
                      placeholder="••••••••"
                      required
                    />
                    <button type="button" onClick={() => setShowPass(!showPass)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition">
                      {showPass ? <HiEyeOff size={18} /> : <HiEye size={18} />}
                    </button>
                  </div>
                </div>

                {!isSignup && (
                  <div className="flex items-center justify-between text-xs">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" />
                      <span className="text-gray-600 font-medium">Remember me</span>
                    </label>
                    <a href="#" className="text-primary font-semibold hover:underline">Forgot password?</a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-shine w-full py-4 mt-2 bg-gradient-to-r from-primary to-primary-dark text-white font-bold rounded-xl shadow-lg shadow-primary/40 hover:shadow-2xl hover:shadow-primary/50 hover:scale-[1.02] active:scale-[0.98] transition disabled:opacity-70 flex items-center justify-center gap-2 text-sm tracking-wide"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      {isSignup ? 'CREATE ACCOUNT' : 'SIGN IN TO PORTAL'} 
                      <HiArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>

              {/* Toggle signup */}
              <div className="mt-6 pt-6 border-t border-gray-200 text-center">
                <p className="text-sm text-gray-500">
                  {isSignup ? 'Already have an account?' : 'No admin account yet?'}{' '}
                  <button onClick={() => setIsSignup(!isSignup)}
                    className="text-primary font-bold hover:underline">
                    {isSignup ? 'Sign In' : 'Setup Admin'}
                  </button>
                </p>
              </div>

              {/* Security badge */}
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                <HiShieldCheck size={14} className="text-emerald-500" />
                <span>Enterprise-grade security · SSL Encrypted</span>
              </div>
            </div>

            <p className="text-center text-xs text-gray-500 mt-4">
              © 2024 Vform Tecnopacks Pvt. Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Reusable input
function FormInput({ label, icon: Icon, type, value, onChange, placeholder, required }) {
  return (
    <div>
      <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">{label}</label>
      <div className="relative group">
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition" size={18} />
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition font-medium"
          placeholder={placeholder}
          required={required}
        />
      </div>
    </div>
  );
}