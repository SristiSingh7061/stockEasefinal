import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import API_BASE, { authFetch } from '../api';

function StockTransfer() {
  const [godowns, setGodowns] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    from_godown_id: '',
    to_godown_id: '',
    product_id: '',
    quantity: '',
  });
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const [godownRes, productRes] = await Promise.all([
        authFetch(`${API_BASE}/godowns`),
        authFetch(`${API_BASE}/products`),
      ]);
      setGodowns(await godownRes.json());
      setProducts(await productRes.json());
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    setSubmitting(true);

    try {
      const res = await authFetch(`${API_BASE}/inventory/transfer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Transfer failed');
      } else {
        setMessage(data.message);
        setForm({ from_godown_id: '', to_godown_id: '', product_id: '', quantity: '' });
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Stock Transfer</h2>

      <div className="max-w-md bg-slate-900 border border-slate-800 rounded-xl p-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-sm text-slate-400 mb-1 block">From Godown</label>
            <select
              required
              value={form.from_godown_id}
              onChange={(e) => setForm({ ...form, from_godown_id: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
            >
              <option value="">Select source godown</option>
              {godowns.map((g) => (
                <option key={g.godown_id} value={g.godown_id}>
                  {g.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-center text-slate-500">
            <ArrowRight size={18} />
          </div>

          <div>
            <label className="text-sm text-slate-400 mb-1 block">To Godown</label>
            <select
              required
              value={form.to_godown_id}
              onChange={(e) => setForm({ ...form, to_godown_id: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
            >
              <option value="">Select destination godown</option>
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

          <div>
            <label className="text-sm text-slate-400 mb-1 block">Quantity</label>
            <input
              type="number"
              required
              min="1"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-3 py-2">
              {error}
            </div>
          )}
          {message && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm rounded-lg px-3 py-2">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-slate-900 font-medium py-2 rounded-lg transition-colors"
          >
            {submitting ? 'Transferring...' : 'Transfer Stock'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default StockTransfer;