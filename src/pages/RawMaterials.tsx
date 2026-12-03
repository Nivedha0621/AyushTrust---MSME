import { useNavigate } from 'react-router-dom';
import { rawMaterials } from '../data';
import { Plus, Scan, CheckCircle2, Clock, Leaf } from 'lucide-react';

export default function RawMaterials() {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Raw Material Traceability</h1>
          <p className="text-sm text-text-secondary mt-1">Track all raw materials from source to manufacturing.</p>
        </div>
        <button
          onClick={() => navigate('/app/raw-materials/add')}
          className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary-dark transition-all shadow-md"
        >
          <Plus className="w-4 h-4" />
          Scan / Add Raw Material
        </button>
      </div>

      {/* Desktop table */}
      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-surface-alt">
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Raw Material ID</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Material</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Source</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Quantity</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Collection Date</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">QR Status</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Batch Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rawMaterials.map(rm => (
                <tr key={rm.id} className="hover:bg-surface-alt/50 transition-colors">
                  <td className="px-5 py-3.5 text-sm font-mono font-semibold text-primary">{rm.id}</td>
                  <td className="px-5 py-3.5">
                    <div>
                      <p className="text-sm font-medium text-text-primary">{rm.name}</p>
                      <p className="text-xs text-text-muted">{rm.species}</p>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-text-secondary">{rm.source}</td>
                  <td className="px-5 py-3.5 text-sm text-text-secondary">{rm.quantity} {rm.unit}</td>
                  <td className="px-5 py-3.5 text-sm text-text-secondary">{rm.collectionDate}</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${
                      rm.status === 'Verified'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}>
                      {rm.status === 'Verified' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {rm.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    {rm.batchLink ? (
                      <button
                        onClick={() => navigate(`/app/batches/${rm.batchLink}`)}
                        className="text-sm text-primary font-medium hover:text-primary-dark"
                      >
                        {rm.batchLink}
                      </button>
                    ) : (
                      <span className="text-sm text-text-muted">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden divide-y divide-border">
          {rawMaterials.map(rm => (
            <div key={rm.id} className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-mono font-semibold text-primary">{rm.id}</span>
                <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full border ${
                  rm.status === 'Verified'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}>
                  {rm.status}
                </span>
              </div>
              <p className="text-sm font-medium text-text-primary">{rm.name}</p>
              <p className="text-xs text-text-muted">{rm.species}</p>
              <div className="flex items-center gap-4 mt-2 text-xs text-text-secondary">
                <span>{rm.source}</span>
                <span>{rm.quantity} {rm.unit}</span>
                <span>{rm.collectionDate}</span>
              </div>
              {rm.batchLink && (
                <button
                  onClick={() => navigate(`/app/batches/${rm.batchLink}`)}
                  className="mt-2 text-xs text-primary font-semibold"
                >
                  Batch: {rm.batchLink}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
