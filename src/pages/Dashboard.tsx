import { useNavigate } from 'react-router-dom';
import {
  Leaf, Package, ShieldCheck, QrCode, FileText,
  TrendingUp, Plus, Scan, ArrowRight
} from 'lucide-react';
import { dashboardStats, batches } from '../data';

const stats = [
  { label: 'Total Raw Materials', value: dashboardStats.totalRawMaterials, icon: Leaf, color: 'bg-emerald-50 text-emerald-600' },
  { label: 'Active Batches', value: dashboardStats.activeBatches, icon: Package, color: 'bg-blue-50 text-blue-600' },
  { label: 'Completed Batches', value: dashboardStats.completedBatches, icon: TrendingUp, color: 'bg-violet-50 text-violet-600' },
  { label: 'Compliance Reports', value: dashboardStats.complianceReports, icon: ShieldCheck, color: 'bg-amber-50 text-amber-600' },
  { label: 'QR Verifications', value: dashboardStats.qrVerifications, icon: QrCode, color: 'bg-teal-50 text-teal-600' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">{greeting}, Admin</h1>
        <p className="text-sm text-text-secondary mt-1">Your batch traceability and compliance overview.</p>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={() => navigate('/app/batches')}
          className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary-dark transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
        >
          <Plus className="w-4 h-4" />
          Create New Batch
        </button>
        <button
          onClick={() => navigate('/app/raw-materials')}
          className="flex items-center gap-2 bg-white border border-primary/30 text-primary-700 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary-50 transition-all"
        >
          <Scan className="w-4 h-4" />
          Scan Raw Material QR
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8 stagger-children">
        {stats.map((s, i) => (
          <div
            key={i}
            className="bg-white rounded-xl border border-border p-4 hover:shadow-md hover:border-primary-200 transition-all duration-300"
          >
            <div className={`w-9 h-9 rounded-lg ${s.color} flex items-center justify-center mb-3`}>
              <s.icon className="w-[18px] h-[18px]" />
            </div>
            <p className="text-2xl font-bold text-text-primary">{s.value.toLocaleString()}</p>
            <p className="text-xs text-text-muted mt-0.5 font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Batch Activity */}
      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <h2 className="text-base font-bold text-text-primary">Recent Batch Activity</h2>
          <button
            onClick={() => navigate('/app/batches')}
            className="text-sm text-primary font-medium hover:text-primary-dark flex items-center gap-1"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Desktop table */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-surface-alt">
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Batch ID</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Product</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Status</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Date</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Traceability</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {batches.slice(0, 4).map(batch => (
                <tr key={batch.id} className="hover:bg-surface-alt/50 transition-colors">
                  <td className="px-5 py-3.5 text-sm font-mono font-semibold text-primary">{batch.id}</td>
                  <td className="px-5 py-3.5 text-sm text-text-primary">{batch.product}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={batch.status} />
                  </td>
                  <td className="px-5 py-3.5 text-sm text-text-secondary">{batch.manufacturingDate}</td>
                  <td className="px-5 py-3.5">
                    <button
                      onClick={() => navigate(`/app/batches/${batch.id}`)}
                      className="text-sm text-primary font-medium hover:text-primary-dark"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="sm:hidden divide-y divide-border">
          {batches.slice(0, 4).map(batch => (
            <div
              key={batch.id}
              className="p-4 hover:bg-surface-alt/50 transition-colors cursor-pointer"
              onClick={() => navigate(`/app/batches/${batch.id}`)}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-mono font-semibold text-primary">{batch.id}</span>
                <StatusBadge status={batch.status} />
              </div>
              <p className="text-sm text-text-primary font-medium">{batch.product}</p>
              <p className="text-xs text-text-muted mt-1">{batch.manufacturingDate}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    'Active': 'bg-blue-50 text-blue-700 border-blue-200',
    'Completed': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Compliance Review': 'bg-amber-50 text-amber-700 border-amber-200',
  };
  return (
    <span className={`inline-flex text-xs font-semibold px-2.5 py-1 rounded-full border ${map[status] || 'bg-gray-50 text-gray-600 border-gray-200'}`}>
      {status}
    </span>
  );
}
