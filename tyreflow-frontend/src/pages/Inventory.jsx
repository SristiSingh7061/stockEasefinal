import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, AlertTriangle } from 'lucide-react';
import API_BASE, { authFetch } from '../api';

function Inventory() {
  const [inventory, setInventory] = useState([]);
  const [godowns, setGodowns] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ godown_id: '', product_id: '', quantity: '' });

  const fetchAll = async () => {
    try {
      const [invRes, godownRes, productRes] = await Promise.all([
        authFetch(`${API_BASE}/inventory`),
        authFetch(`${API_BASE}/godowns`),
        authFetch(`${API_BASE}/products`),
      ]);
      setInventory(await invRes.json());
      setGodowns(await godownRes.json());
      setProducts(await productRes.json());
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const openAddForm = () => {
    setForm({ godown_id: '', product_id: '', quantity: '' });
    setEditingId(null);
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setForm({
      godown_id: item.godown_id,
      product_id: item.product_id,
      quantity: item.quantity,
    });
    setEditingId(item.inventory_id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await authFetch(`${API_BASE}/inventory/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ quantity: form.quantity }),
        });
      } else {
        await authFetch(`${API_BASE}/inventory`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
      }
      setShowForm(false);
      fetchAll();
    } catch (err) {
      console.error('Error saving inventory:', err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this inventory record?')) return;
    try {
      await authFetch(`${API_BASE}/inventory/${id}`, { method: 'DELETE' });
      fetchAll();
    } catch (err) {
      console.error('Error deleting inventory:', err);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Inventory</h2>
        <button
          onClick={openAddForm}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={18} /> Add Stock Entry
        </button>
      </div>

      {loading ? (
        <p className="text-slate-400">Loading...</p>
      ) : inventory.length === 0 ? (
        <p className="text-slate-400">No inventory records yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="w-full text-left">
            <thead className="bg-slate-900 text-slate-400 text-sm">
              <tr>
                <th className="px-4 py-3">Godown</th>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Quantity</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item) => {
                const isLow = item.quantity < 10;
                return (
                  <tr key={item.inventory_id} className="border-t border-slate-800 hover:bg-slate-900/50">
                    <td className="px-4 py-3">
                      {item.Godown?.name}
                      <div className="text-xs text-slate-500">{item.Godown?.location}</div>
                    </td>
                    <td className="px-4 py-3">
                      {item.Product?.brand} — {item.Product?.size}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`flex items-center gap-1 font-medium ${
                          isLow ? 'text-red-400' : 'text-slate-200'
                        }`}
                      >
                        {isLow && <AlertTriangle size={14} />}
                        {item.quantity}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openEditForm(item)}
                          className="p-2 rounded-lg hover:bg-slate-800 text-slate-300"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.inventory_id)}
                          className="p-2 rounded-lg hover:bg-slate-800 text-red-400"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 w-full max-w-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">
                {editingId ? 'Update Quantity' : 'Add Stock Entry'}
              </h3>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-200">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {!editingId && (
                <>
                  <div>
                    <label className="text-sm text-slate-400 mb-1 block">Godown</label>
                    <select
                      required
                      value={form.godown_id}
                      onChange={(e) => setForm({ ...form, godown_id: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                    >
                      <option value="">Select godown</option>
                      {godowns.map((g) => (
                        <option key={g.godown_id} value={g.godown_id}>
                          {g.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-slate-400 mb-1 block">Product</label>
                    <select
                      required
                      value={form.product_id}
                      onChange={(e) => setForm({ ...form, product_id: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                    >
                      <option value="">Select product</option>
                      {products.map((p) => (
                        <option key={p.product_id} value={p.product_id}>
                          {p.brand} — {p.size}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}
              <div>
                <label className="text-sm text-slate-400 mb-1 block">Quantity</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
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

export default Inventory;