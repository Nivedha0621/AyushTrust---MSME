import { useNavigate } from 'react-router-dom';
import { batches } from '../data';
import { Plus, CheckCircle2, Clock, AlertCircle, QrCode } from 'lucide-react';

export default function Batches() {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Batch Traceability</h1>
          <p className="text-sm text-text-secondary mt-1">All manufacturing batches with traceability status.</p>
        </div>
        <button
          onClick={() => navigate('/app/raw-materials/add')}
          className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary-dark transition-all shadow-md"
        >
          <Plus className="w-4 h-4" />
          New Batch from Raw Material
        </button>
      </div>

      {/* Batch Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4 stagger-children">
        {batches.map(batch => (
          <div
            key={batch.id}
            onClick={() => navigate(`/app/batches/${batch.id}`)}
            className="bg-white rounded-xl border border-border p-5 hover:shadow-lg hover:border-primary-200 transition-all duration-300 cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-sm font-mono font-bold text-primary">{batch.id}</p>
                <p className="text-base font-semibold text-text-primary mt-0.5">{batch.product}</p>
              </div>
              <StatusBadge status={batch.status} />
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
              <div>
                <p className="text-xs text-text-muted font-medium">Raw Material</p>
                <p className="text-text-secondary">{batch.rawMaterialName} ({batch.rawMaterialId})</p>
              </div>
              <div>
                <p className="text-xs text-text-muted font-medium">Manufacturing Date</p>
                <p className="text-text-secondary">{batch.manufacturingDate}</p>
              </div>
              <div>
                <p className="text-xs text-text-muted font-medium">Current Stage</p>
                <p className="text-text-secondary">{batch.currentStage}</p>
              </div>
              <div>
                <p className="text-xs text-text-muted font-medium">Compliance</p>
                <ComplianceBadge status={batch.complianceStatus} />
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border">
              <div className="flex items-center gap-1.5 text-xs text-text-muted">
                <QrCode className="w-3.5 h-3.5" />
                {batch.qrGenerated ? 'QR Generated' : 'QR Pending'}
              </div>
              <span className="text-xs font-semibold text-primary group-hover:translate-x-1 transition-transform">
                View Details →
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { bg: string; icon: React.ReactNode }> = {
    'Active': { bg: 'bg-blue-50 text-blue-700 border-blue-200', icon: <Clock className="w-3 h-3" /> },
    'Completed': { bg: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: <CheckCircle2 className="w-3 h-3" /> },
    'Compliance Review': { bg: 'bg-amber-50 text-amber-700 border-amber-200', icon: <AlertCircle className="w-3 h-3" /> },
  };
  const s = map[status] || { bg: 'bg-gray-50 text-gray-600 border-gray-200', icon: null };
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${s.bg}`}>
      {s.icon}
      {status}
    </span>
  );
}

function ComplianceBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    'Compliant': 'text-emerald-600',
    'Needs Review': 'text-amber-600',
    'Missing Information': 'text-red-500',
  };
  return <p className={`text-sm font-medium ${map[status] || 'text-text-secondary'}`}>{status}</p>;
}
