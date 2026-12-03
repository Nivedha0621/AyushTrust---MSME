import { useNavigate } from 'react-router-dom';
import { FileText, ShieldCheck, Leaf, QrCode, Download, Eye, Printer } from 'lucide-react';
import { dashboardStats } from '../data';

const reportsList = [
  {
    title: 'Batch Traceability Report',
    desc: 'Complete end-to-end audit trail of all active and completed manufacturing batches.',
    icon: FileText,
    count: `${dashboardStats.completedBatches + dashboardStats.activeBatches} Batches`,
    link: '/app/batches',
  },
  {
    title: 'Compliance Report',
    desc: 'GMP / AYUSH checklist documentation status and audit-readiness summaries.',
    icon: ShieldCheck,
    count: `${dashboardStats.complianceReports} Reports`,
    link: '/app/compliance',
  },
  {
    title: 'Raw Material Report',
    desc: 'Source locations, collector metadata, and collection date registries.',
    icon: Leaf,
    count: `${dashboardStats.totalRawMaterials} Records`,
    link: '/app/raw-materials',
  },
  {
    title: 'QR Verification Report',
    desc: 'Consumer scan frequency, product verification events, and location breakdown.',
    icon: QrCode,
    count: `${dashboardStats.qrVerifications} Scans`,
    link: '/app/qr-verification',
  },
];

export default function Reports() {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">Reports</h1>
        <p className="text-sm text-text-secondary mt-1">Exportable traceability and compliance documentation.</p>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <MetricCard label="Total Batches" value="104" />
        <MetricCard label="Traced Batches" value="104" />
        <MetricCard label="Compliance Reports" value="87" />
        <MetricCard label="Consumer QR Scans" value="342" />
      </div>

      {/* Report Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {reportsList.map((rep, i) => (
          <div key={i} className="bg-white rounded-2xl border border-border p-6 hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
                <rep.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-surface-alt text-text-secondary border border-border">
                {rep.count}
              </span>
            </div>
            <h3 className="text-base font-bold text-text-primary mb-1">{rep.title}</h3>
            <p className="text-xs text-text-secondary leading-relaxed mb-6">{rep.desc}</p>

            <div className="flex gap-2">
              <button
                onClick={() => navigate(rep.link)}
                className="flex-1 flex items-center justify-center gap-1.5 bg-primary-50 text-primary-700 py-2 rounded-lg text-xs font-semibold hover:bg-primary-100 transition-colors"
              >
                <Eye className="w-3.5 h-3.5" /> View
              </button>
              <button
                onClick={() => window.print()}
                className="flex items-center justify-center gap-1.5 bg-white border border-border text-text-secondary px-3 py-2 rounded-lg text-xs font-semibold hover:bg-surface-alt transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> Download
              </button>
              <button
                onClick={() => window.print()}
                className="flex items-center justify-center gap-1.5 bg-white border border-border text-text-secondary px-3 py-2 rounded-lg text-xs font-semibold hover:bg-surface-alt transition-colors"
              >
                <Printer className="w-3.5 h-3.5" /> Print
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-xl border border-border p-4">
      <p className="text-2xl font-bold text-text-primary">{value}</p>
      <p className="text-xs text-text-muted font-medium mt-0.5">{label}</p>
    </div>
  );
}
