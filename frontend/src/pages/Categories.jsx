import { useEffect, useState } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';
import PageHeader from '../components/Common/PageHeader';
import Modal from '../components/Common/Modal';
import Button from '../components/Common/Button';
import { HiPlus, HiPencil, HiTrash, HiTag } from 'react-icons/hi';

export default function Categories() {
  const [cats, setCats] = useState([]);
  const [modal, setModal] = useState({ open: false, cat: null });
  const [form, setForm] = useState({ name: '', description: '' });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const { data } = await api.get('/categories');
      setCats(data);
    } catch (err) { toast.error('Failed'); }
  };

  const openModal = (cat) => {
    setForm({ name: cat?.name || '', description: cat?.description || '' });
    setModal({ open: true, cat });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modal.cat) {
        await api.put(`/categories/${modal.cat.id}`, form);
        toast.success('Updated');
      } else {
        await api.post('/categories', form);
        toast.success('Created');
      }
      setModal({ open: false, cat: null });
      fetchData();
    } catch (err) { toast.error('Error'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete?')) return;
    try {
      await api.delete(`/categories/${id}`);
      toast.success('Deleted');
      fetchData();
    } catch (err) { toast.error('Failed'); }
  };

  const input = "w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 font-medium";
  const label = "block text-[10px] font-black text-gray-600 mb-1.5 uppercase tracking-widest";

  return (
    <div>
      <PageHeader title="Categories" subtitle="Organize your asset types"
        action={<Button icon={HiPlus} onClick={() => openModal(null)}>Add Category</Button>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cats.length === 0 ? (
          <div className="col-span-full text-center py-16">
            <div className="inline-flex flex-col items-center gap-2 text-gray-400">
              <HiTag size={40} />
              <p className="text-sm font-medium">No categories yet</p>
            </div>
          </div>
        ) : cats.map(c => (
          <div key={c.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm card-hover">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-dark rounded-2xl flex items-center justify-center mb-4 shadow-md">
              <HiTag className="text-white" size={22} />
            </div>
            <h3 className="text-lg font-black text-secondary mb-1">{c.name}</h3>
            <p className="text-sm text-gray-500 mb-4 min-h-[40px]">{c.description || 'No description'}</p>
            <div className="flex gap-2 pt-4 border-t border-gray-100">
              <button onClick={() => openModal(c)}
                className="flex-1 py-2 text-sm font-bold text-amber-600 hover:bg-amber-50 rounded-lg transition flex items-center justify-center gap-1">
                <HiPencil size={16} /> Edit
              </button>
              <button onClick={() => handleDelete(c.id)}
                className="flex-1 py-2 text-sm font-bold text-accent hover:bg-red-50 rounded-lg transition flex items-center justify-center gap-1">
                <HiTrash size={16} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={modal.open} onClose={() => setModal({ open: false, cat: null })}
        title={modal.cat ? 'Edit Category' : 'Add Category'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={label}>Name *</label>
            <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
              className={input} placeholder="Laptop, Safety Gear, etc." />
          </div>
          <div>
            <label className={label}>Description</label>
            <textarea rows="3" value={form.description}
              onChange={e => setForm({...form, description: e.target.value})} className={input} />
          </div>
          <div className="flex justify-end pt-4 border-t border-gray-100">
            <Button type="submit">{modal.cat ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}