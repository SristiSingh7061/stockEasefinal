import { useState, useEffect } from 'react';
import { Warehouse, Package, Boxes, AlertTriangle, Clock, CheckCircle2 } from 'lucide-react';
import API_BASE, { authFetch } from '../api';

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex items-center gap-4">
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon size={20} />
      </div>
      <div>
        <p className="text-2xl font-semibold">{value}</p>
        <p className="text-sm text-slate-400">{label}</p>
      </div>
    </div>
  );
}

function TrendChart({ data }) {
  const points = data && data.length ? data.map((d) => d.value) : [20, 34, 28, 42, 50, 58, 47];
  const labels = data && data.length ? data.map((d) => d.label) : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const chartWidth = 1000;
  const chartHeight = 260;
  const paddingX = 30;
  const paddingTop = 30;
  const paddingBottom = 40;
  const max = Math.max(...points, 1);
  const min = Math.min(...points, 0);
  const innerWidth = chartWidth - paddingX * 2;
  const innerHeight = chartHeight - paddingTop - paddingBottom;

  const coords = points.map((value, index) => {
    const x = paddingX + (innerWidth / (points.length - 1)) * index;
    const y = paddingTop + innerHeight - ((value - min) / (max - min || 1)) * innerHeight;
    return { x, y, value };
  });

  const smoothPath = coords.reduce((acc, point, i, arr) => {
    if (i === 0) return `M ${point.x} ${point.y}`;
    const prev = arr[i - 1];
    const midX = (prev.x + point.x) / 2;
    return `${acc} C ${midX} ${prev.y}, ${midX} ${point.y}, ${point.x} ${point.y}`;
  }, '');

  const fillPath = `${smoothPath} L ${coords[coords.length - 1].x} ${paddingTop + innerHeight} L ${coords[0].x} ${paddingTop + innerHeight} Z`;

  return (
    <div className="mt-4 w-full h-72">
      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5eead4" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#5eead4" stopOpacity="0" />
          </linearGradient>
          <filter id="trendGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {[0, 1, 2, 3].map((line) => {
          const y = paddingTop + (innerHeight / 3) * line;
          return (
            <line
              key={line}
              x1={paddingX}
              y1={y}
              x2={chartWidth - paddingX}
              y2={y}
              stroke="#64748b"
              strokeWidth="1"
              opacity="0.3"
            />
          );
        })}

        <path d={fillPath} fill="url(#trendFill)" />
        <path
          d={smoothPath}
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#trendGlow)"
          vectorEffect="non-scaling-stroke"
        />

        {coords.map((point, index) => (
          <g key={index}>
            <circle cx={point.x} cy={point.y} r="6" fill="#0f172a" stroke="#5eead4" strokeWidth="3" filter="url(#trendGlow)" />
            <text x={point.x} y={point.y - 16} textAnchor="middle" fill="#f1f5f9" fontSize="15" fontWeight="700">
              {point.value}
            </text>
            <text x={point.x} y={chartHeight - 12} textAnchor="middle" fill="#94a3b8" fontSize="13">
              {labels[index]}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function StockBarChart({ data }) {
  if (!data || data.length === 0) {
    return <div className="mt-5 h-48 flex items-center justify-center text-sm text-slate-500">No stock breakdown available.</div>;
  }

  const values = data.map((item) => item.value);
  const max = Math.max(...values, 1) * 1.08;
  const chartWidth = 280;
  const chartHeight = 150;
  const padding = 22;
  const innerWidth = chartWidth - padding * 2;
  const innerHeight = chartHeight - padding * 2;
  const gap = 14;
  const barWidth = Math.max(24, (innerWidth - gap * (data.length - 1)) / data.length);

  return (
    <div className="mt-5 h-52">
      <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full">
        <defs>
          <linearGradient id="stockBarGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
          <filter id="stockBarBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect x="0" y="0" width="100%" height="100%" rx="18" fill="transparent" />

        {[0, 1, 2, 3].map((line) => {
          const y = padding + (innerHeight / 3) * line;
          return <line key={line} x1={padding} y1={y} x2={chartWidth - padding} y2={y} stroke="#334155" strokeWidth="1" />;
        })}

        {data.map((item, index) => {
          const x = padding + index * (barWidth + gap);
          const barHeight = (item.value / max) * innerHeight;
          const y = padding + innerHeight - barHeight;
          return (
            <g key={item.label}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx="10"
                fill="url(#stockBarGradient)"
                filter="url(#stockBarBlur)"
              />
              <rect x={x} y={padding + innerHeight - 4} width={barWidth} height={4} rx="2" fill="#0f172a" />
              <text x={x + barWidth / 2} y={y - 10} textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">
                {item.value}
              </text>
              <text x={x + barWidth / 2} y={chartHeight - padding + 16} textAnchor="middle" fill="#94a3b8" fontSize="10">
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await authFetch(`${API_BASE}/dashboard/stats`);
        if (!res.ok) throw new Error('Failed to load dashboard');
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error('Error loading dashboard:', err);
        setError('Could not load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Dashboard</h2>

      {loading ? (
        <p className="text-slate-400">Loading...</p>
      ) : error || !stats ? (
        <p className="text-red-400">{error || 'No data available'}</p>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard
              icon={Warehouse}
              label="Total Godowns"
              value={stats.totalGodowns}
              color="bg-blue-500/10 text-blue-400"
            />
            <StatCard
              icon={Package}
              label="Total Products"
              value={stats.totalProducts}
              color="bg-purple-500/10 text-purple-400"
            />
            <StatCard
              icon={Boxes}
              label="Total Stock (units)"
              value={stats.totalStock}
              color="bg-emerald-500/10 text-emerald-400"
            />
            <StatCard
              icon={Clock}
              label="Pending Orders"
              value={stats.pendingOrders}
              color="bg-amber-500/10 text-amber-400"
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 lg:col-span-2">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-xs text-emerald-400 font-semibold tracking-wide">STOCK MOVEMENT TREND</span>
                  <h3 className="font-medium text-white text-2xl mt-1">Last 7 days</h3>
                </div>
                <span className="text-xs text-slate-400">Updated hourly</span>
              </div>
              <p className="text-sm text-slate-400 mb-2">A smooth view of stock trends and inventory momentum across the warehouse.</p>
              <TrendChart />
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-white">Stock by Godown</h3>
                <span className="text-xs text-slate-400">Live</span>
              </div>
              <StockBarChart
                data={
                  stats?.godownBreakdown?.map((item) => ({
                    label: item.godownName || item.name,
                    value: item.totalQuantity ?? item.total ?? 0,
                  })) || []
                }
              />
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle size={18} className="text-red-400" />
                <h3 className="font-medium">Low Stock Alerts (below 10 units)</h3>
              </div>

              {!stats.lowStockItems || stats.lowStockItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center mb-3">
                    <CheckCircle2 size={28} className="text-emerald-400" />
                  </div>
                  <p className="text-slate-200 font-medium">All stock levels are healthy</p>
                  <p className="text-slate-500 text-sm mt-1">No products are running low right now</p>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  {stats.lowStockItems.map((item) => (
                    <div
                      key={item.inventory_id}
                      className="flex items-center justify-between bg-red-500/5 border border-red-500/20 rounded-lg px-4 py-2"
                    >
                      <div>
                        <p className="text-sm font-medium text-white">
                          {item.Product?.brand} — {item.Product?.size}
                        </p>
                        <p className="text-xs text-slate-400">
                          {item.Godown?.name}, {item.Godown?.location}
                        </p>
                      </div>
                      <span className="text-red-400 font-semibold">{item.quantity} left</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <h3 className="font-medium mb-4 text-white">Recent Orders</h3>
              {!stats.recentOrders || stats.recentOrders.length === 0 ? (
                <p className="text-slate-500 text-sm">No orders yet.</p>
              ) : (
                <div className="flex flex-col gap-2">
                  {stats.recentOrders.map((order) => (
                    <div
                      key={order.order_id}
                      className="flex items-center justify-between bg-slate-800/50 rounded-lg px-4 py-2"
                    >
                      <div>
                        <p className="text-sm font-medium">{order.customer_name}</p>
                        <p className="text-xs text-slate-500">{order.customer_phone}</p>
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-medium ${
                          order.status === 'Pending'
                            ? 'bg-amber-500/10 text-amber-400'
                            : 'bg-emerald-500/10 text-emerald-400'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;