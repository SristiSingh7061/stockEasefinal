import { useState, useEffect } from 'react';
import { Send, CheckCircle2, XCircle } from 'lucide-react';
import API_BASE, { authFetch } from '../api';

function Orders() {
  const [message, setMessage] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await authFetch(`${API_BASE}/orders`);
      setOrders(await res.json());
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);
    setError(null);
    setSubmitting(true);

    try {
      const res = await authFetch(`${API_BASE}/whatsapp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          customer_name: customerName,
          customer_phone: customerPhone,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Could not parse this message');
      } else {
        setResult(data);
        setMessage('');
        setCustomerName('');
        setCustomerPhone('');
        fetchOrders();
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await authFetch(`${API_BASE}/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      fetchOrders();
    } catch (err) {
      console.error('Error updating order status:', err);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">WhatsApp Orders</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-sm font-medium text-slate-400 mb-4">
            Simulate Incoming WhatsApp Message
          </h3>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-sm text-slate-400 mb-1 block">Message</label>
              <textarea
                required
                rows={3}
                placeholder='e.g. "Need 10 pieces of MRF 10R20"'
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="text-sm text-slate-400 mb-1 block">Customer Name</label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="text-sm text-slate-400 mb-1 block">Customer Phone</label>
              <input
                type="text"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-3 py-2 flex items-start gap-2">
                <XCircle size={16} className="mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-slate-900 font-medium py-2 rounded-lg transition-colors"
            >
              <Send size={16} /> {submitting ? 'Processing...' : 'Send Message'}
            </button>
          </form>

          {result && (
            <div className="mt-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4 text-sm">
              <div className="flex items-center gap-2 text-emerald-400 font-medium mb-2">
                <CheckCircle2 size={16} /> {result.message}
              </div>
              <p className="text-slate-300">
                Parsed: {result.parsed.quantity}x {result.parsed.brand} {result.parsed.size}
              </p>
              <p className="text-slate-400">
                Available at: {result.available_godown?.name} ({result.available_godown?.location})
              </p>
            </div>
          )}
        </div>

        <div>
          <h3 className="text-sm font-medium text-slate-400 mb-4">Recent Orders</h3>
          <div className="flex flex-col gap-2">
            {orders.length === 0 ? (
              <p className="text-slate-500 text-sm">No orders yet.</p>
            ) : (
              orders
                .slice()
                .reverse()
                .map((order) => (
                  <div
                    key={order.order_id}
                    className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-medium">{order.customer_name}</p>
                      <p className="text-xs text-slate-500">{order.customer_phone}</p>
                    </div>
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.order_id, e.target.value)}
                      className={`text-xs px-2 py-1 rounded-full font-medium border-none outline-none cursor-pointer ${
                        order.status === 'Pending'
                          ? 'bg-amber-500/10 text-amber-400'
                          : order.status === 'Dispatched'
                          ? 'bg-blue-500/10 text-blue-400'
                          : 'bg-emerald-500/10 text-emerald-400'
                      }`}
                    >
                      <option value="Pending" className="bg-slate-900 text-slate-200">Pending</option>
                      <option value="Dispatched" className="bg-slate-900 text-slate-200">Dispatched</option>
                      <option value="Delivered" className="bg-slate-900 text-slate-200">Delivered</option>
                    </select>
                  </div>
                ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Orders;