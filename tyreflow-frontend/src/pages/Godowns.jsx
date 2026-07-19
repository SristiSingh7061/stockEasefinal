import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import API_BASE, { authFetch } from '../api';

function Godowns() {
  const [godowns, setGodowns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', location: '' });

  const fetchGodowns = async () => {
    try {
      const res = await authFetch(`${API_BASE}/godowns`);
      const data = await res.json();
      setGodowns(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching godowns:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGodowns();
  }, []);

  const openAddForm = () => {
    setForm({ name: '', location: '' });
    setEditingId(null);
    setShowForm(true);
  };

  const openEditForm = (godown) => {
    setForm({ name: godown.name, location: godown.location });
    setEditingId(godown.godown_id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await authFetch(`${API_BASE}/godowns/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
      } else {
        await authFetch(`${API_BASE}/godowns`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
      }
      setShowForm(false);
      fetchGodowns();
    } catch (err) {
      console.error('Error saving godown:', err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this godown?')) return;
    try {
      await authFetch(`${API_BASE}/godowns/${id}`, { method: 'DELETE' });
      fetchGodowns();
    } catch (err) {
      console.error('Error deleting godown:', err);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Godown Setup</h2>
        <button
          onClick={openAddForm}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={18} /> Add Godown
        </button>
      </div>

      {loading ? (
        <p className="text-slate-400">Loading...</p>
      ) : godowns.length === 0 ? (
        <p className="text-slate-400">No godowns yet. Add one to get started.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="w-full text-left">
            <thead className="bg-slate-900 text-slate-400 text-sm">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {godowns.map((g) => (
                <tr key={g.godown_id} className="border-t border-slate-800 hover:bg-slate-900/50">
                  <td className="px-4 py-3 text-slate-400">{g.godown_id}</td>
                  <td className="px-4 py-3">{g.name}</td>
                  <td className="px-4 py-3 text-slate-300">{g.location}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => openEditForm(g)}
                        className="p-2 rounded-lg hover:bg-slate-800 text-slate-300"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(g.godown_id)}
                        className="p-2 rounded-lg hover:bg-slate-800 text-red-400"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 w-full max-w-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">
                {editingId ? 'Edit Godown' : 'Add Godown'}
              </h3>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-200">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="text-sm text-slate-400 mb-1 block">Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="text-sm text-slate-400 mb-1 block">Location</label>
                <input
                  type="text"
                  required
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-medium py-2 rounded-lg transition-colors"
              >
                {editingId ? 'Update' : 'Create'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Godowns;