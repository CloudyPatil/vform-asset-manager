export default function Logo({ size = 'md', textColor = 'text-secondary' }) {
  const sizes = {
    sm: { icon: 'w-9 h-9', text: 'text-base' },
    md: { icon: 'w-12 h-12', text: 'text-lg' },
    lg: { icon: 'w-16 h-16', text: 'text-2xl' },
  };
  const s = sizes[size];

  return (
    <div className="flex items-center gap-3">
      <div className={`${s.icon} bg-gradient-to-br from-primary to-primary-dark shadow-lg shadow-primary/30 rounded-2xl flex items-center justify-center`}>
        <svg viewBox="0 0 24 24" fill="none" className="w-3/5 h-3/5">
          <path d="M4 4L12 20L20 4" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="18" cy="6" r="2" fill="#E63946"/>
        </svg>
      </div>
      <div>
        <p className={`font-black tracking-tight ${textColor} ${s.text}`}>Vform AMS</p>
        <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-widest -mt-0.5">Enterprise Portal</p>
      </div>
    </div>
  );
}