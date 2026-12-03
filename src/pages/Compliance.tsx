import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { batches, getComplianceForBatch } from '../data';
import { ShieldCheck, CheckCircle2, AlertCircle, XCircle, FileText, Play } from 'lucide-react';

export default function Compliance() {
  const navigate = useNavigate();
  const [selectedBatch, setSelectedBatch] = useState(batches[0].id);
  const [checkRun, setCheckRun] = useState(false);
  const [running, setRunning] = useState(false);
  const compliance = getComplianceForBatch(selectedBatch);

  const handleRunCheck = () => {
    setRunning(true);
    setTimeout(() => {
      setRunning(false);
      setCheckRun(true);
    }, 1200);
  };

  // Group items by category
  const categories = compliance.items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, typeof compliance.items>);

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">GMP / AYUSH Compliance Support</h1>
          <p className="text-sm text-text-secondary mt-1">Compliance documentation support — configured GMP / AYUSH checklist.</p>
        </div>
      </div>

      {/* Batch selector */}
      <div className="bg-white rounded-xl border border-border p-4 mb-6">
        <label className="block text-sm font-medium text-text-primary mb-2">Select Batch</label>
        <select
          value={selectedBatch}
          onChange={e => { setSelectedBatch(e.target.value); setCheckRun(false); }}
          className="w-full sm:w-auto px-4 py-2.5 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all bg-white"
        >
          {batches.map(b => (
            <option key={b.id} value={b.id}>{b.id} — {b.product}</option>
          ))}
        </select>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Checklist */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-border p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-bold text-text-primary">Compliance Checklist</h2>
            <ComplianceStatusBadge status={compliance.status} />
          </div>

          {Object.entries(categories).map(([category, items]) => (
            <div key={category} className="mb-5 last:mb-0">
              <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3">{category}</h3>
              <div className="space-y-2">
                {items.map((item, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                      item.checked
                        ? 'bg-emerald-50/50 border-emerald-100'
                        : 'bg-amber-50/50 border-amber-100'
                    }`}
                  >
                    {item.checked ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />
                    )}
                    <span className={`text-sm ${item.checked ? 'text-text-primary' : 'text-amber-700 font-medium'}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="flex gap-3 mt-6">
            <button
              onClick={handleRunCheck}
              disabled={running}
              className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary-dark transition-all shadow-md disabled:opacity-60"
            >
              {running ? (
                <>
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  Running Check...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Run Compliance Check
                </>
              )}
            </button>
            <button
              onClick={() => navigate(`/app/compliance/report/${selectedBatch}`)}
              className="flex items-center gap-2 bg-white border border-border text-text-primary px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-surface-alt transition-all"
            >
              <FileText className="w-4 h-4" />
              Generate Report
            </button>
          </div>
        </div>

        {/* Check Results */}
        <div>
          {checkRun ? (
            <div className="bg-white rounded-2xl border border-border p-6 animate-scale-in">
              <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-center text-base font-bold text-text-primary mb-4">Compliance Check Complete</h3>

              <div className="space-y-3">
                <ResultRow icon={CheckCircle2} color="text-emerald-500" label="Completed" value={compliance.completed} />
                <ResultRow icon={AlertCircle} color="text-amber-500" label="Needs Review" value={compliance.needsReview} />
                <ResultRow icon={XCircle} color="text-red-500" label="Missing" value={compliance.missing} />
              </div>

              {(compliance.needsReview > 0 || compliance.missing > 0) && (
                <div className="mt-4 bg-amber-50 border border-amber-100 rounded-lg p-3">
                  <p className="text-xs text-amber-700 font-medium">
                    Please review the missing information before generating the final report.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-border p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-surface-alt flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-6 h-6 text-text-muted" />
              </div>
              <p className="text-sm text-text-muted">
                Run a compliance check to see the results summary.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ComplianceStatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    'Compliant': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Needs Review': 'bg-amber-50 text-amber-700 border-amber-200',
    'Missing Information': 'bg-red-50 text-red-600 border-red-200',
  };
  return (
    <span className={`inline-flex text-xs font-semibold px-2.5 py-1 rounded-full border ${map[status] || ''}`}>
      {status}
    </span>
  );
}

function ResultRow({ icon: Icon, color, label, value }: {
  icon: React.ElementType; color: string; label: string; value: number;
}) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-surface-alt">
      <div className="flex items-center gap-2">
        <Icon className={`w-5 h-5 ${color}`} />
        <span className="text-sm font-medium text-text-primary">{label}</span>
      </div>
      <span className="text-lg font-bold text-text-primary">{value}</span>
    </div>
  );
}
