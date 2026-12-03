import { useParams, useNavigate } from 'react-router-dom';
import { batches } from '../data';
import { ArrowLeft, CheckCircle2, Clock, Circle, FileText, QrCode, Leaf, MapPin, User, Package } from 'lucide-react';

export default function BatchDetail() {
  const { batchId } = useParams();
  const navigate = useNavigate();
  const batch = batches.find(b => b.id === batchId);

  if (!batch) {
    return (
      <div className="animate-fade-in text-center py-20">
        <p className="text-text-muted">Batch not found.</p>
        <button onClick={() => navigate('/app/batches')} className="mt-4 text-primary font-medium text-sm">← Back to Batches</button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <button
        onClick={() => navigate('/app/batches')}
        className="flex items-center gap-2 text-sm text-text-secondary hover:text-primary mb-4"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Batches
      </button>

      {/* Header */}
      <div className="bg-white rounded-2xl border border-border p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">Batch Detail</p>
            <h1 className="text-2xl font-bold text-text-primary">{batch.product}</h1>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-text-secondary">
              <span className="font-mono font-semibold text-primary">{batch.id}</span>
              <span>•</span>
              <span>{batch.manufacturingDate}</span>
              <span>•</span>
              <StatusBadge status={batch.status} />
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate(`/app/compliance/report/${batch.id}`)}
              className="flex items-center gap-2 bg-white border border-border text-text-primary px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-surface-alt transition-all"
            >
              <FileText className="w-4 h-4" />
              Compliance Report
            </button>
            <button
              onClick={() => navigate(`/app/product-qr/${batch.id}`)}
              className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary-dark transition-all shadow-md"
            >
              <QrCode className="w-4 h-4" />
              Generate Product QR
            </button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Timeline */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-border p-6">
          <h2 className="text-base font-bold text-text-primary mb-5">Manufacturing Timeline</h2>

          <div className="relative">
            {batch.stages.map((stage, i) => (
              <div key={i} className="flex gap-4 mb-6 last:mb-0">
                {/* Connector */}
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    stage.status === 'Completed' ? 'bg-emerald-100' :
                    stage.status === 'In Progress' ? 'bg-blue-100' : 'bg-gray-100'
                  }`}>
                    {stage.status === 'Completed' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : stage.status === 'In Progress' ? (
                      <Clock className="w-4 h-4 text-blue-600" />
                    ) : (
                      <Circle className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                  {i < batch.stages.length - 1 && (
                    <div className={`w-0.5 flex-1 mt-1 ${
                      stage.status === 'Completed' ? 'bg-emerald-200' : 'bg-gray-200'
                    }`} />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-1">
                  <div className="flex items-center justify-between">
                    <h3 className={`text-sm font-semibold ${
                      stage.status === 'Pending' ? 'text-text-muted' : 'text-text-primary'
                    }`}>
                      {stage.name}
                    </h3>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      stage.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' :
                      stage.status === 'In Progress' ? 'bg-blue-50 text-blue-700' :
                      'bg-gray-50 text-gray-500'
                    }`}>
                      {stage.status}
                    </span>
                  </div>
                  {stage.date && <p className="text-xs text-text-muted mt-1">{stage.date}</p>}
                  {stage.user && <p className="text-xs text-text-secondary mt-0.5">By: {stage.user}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Source Traceability */}
        <div className="bg-white rounded-2xl border border-border p-6">
          <h2 className="text-base font-bold text-text-primary mb-5">Source Traceability</h2>

          <div className="space-y-4">
            <InfoRow icon={Leaf} label="Raw Material" value={batch.rawMaterialName} />
            <InfoRow icon={MapPin} label="Source" value={batch.source} />
            <InfoRow icon={User} label="Supplier" value={batch.supplier} />
            <InfoRow icon={Package} label="Quantity" value={batch.quantity} />
            <InfoRow icon={Package} label="Raw Material Batch" value={batch.rawMaterialId} />
          </div>

          <hr className="my-5 border-border" />

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-muted">Compliance</span>
              <ComplianceBadge status={batch.complianceStatus} />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-muted">QR Status</span>
              <span className={`font-medium ${batch.qrGenerated ? 'text-emerald-600' : 'text-amber-600'}`}>
                {batch.qrGenerated ? 'Generated' : 'Pending'}
              </span>
            </div>
          </div>

          <hr className="my-5 border-border" />

          <button
            onClick={() => navigate(`/verify/${batch.id}`)}
            className="w-full bg-primary-50 text-primary-700 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary-100 transition-all"
          >
            Preview Consumer View →
          </button>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-lg bg-surface-alt flex items-center justify-center flex-shrink-0">
        <Icon className="w-4 h-4 text-text-muted" />
      </div>
      <div>
        <p className="text-xs text-text-muted font-medium">{label}</p>
        <p className="text-sm font-medium text-text-primary">{value}</p>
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

function ComplianceBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    'Compliant': 'text-emerald-600',
    'Needs Review': 'text-amber-600',
    'Missing Information': 'text-red-500',
  };
  return <span className={`font-medium ${map[status] || 'text-text-secondary'}`}>{status}</span>;
}
