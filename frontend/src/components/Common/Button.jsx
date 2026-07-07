export default function Button({ children, variant = 'primary', size = 'md', icon: Icon, ...props }) {
  const variants = {
    primary: 'bg-gradient-to-r from-primary to-primary-dark text-white shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:scale-[1.02]',
    secondary: 'bg-white border border-gray-200 text-secondary hover:bg-gray-50 hover:border-gray-300',
    danger: 'bg-gradient-to-r from-accent to-red-600 text-white shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40',
    success: 'bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg shadow-emerald-500/30',
    ghost: 'text-primary hover:bg-primary-light',
  };
  const sizes = {
    sm: 'px-3 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button {...props}
      className={`btn-shine ${variants[variant]} ${sizes[size]} font-bold rounded-xl transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed tracking-wide ${props.className || ''}`}>
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );
}