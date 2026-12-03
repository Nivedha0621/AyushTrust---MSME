import { pilotMetrics } from '../data';
import { BarChart3, AlertCircle } from 'lucide-react';

export default function PilotMetrics() {
  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">Pilot Performance</h1>
        <p className="text-sm text-text-secondary mt-1">Key metrics and targets for the AyushTrust deployment pilot.</p>
      </div>

      {/* Required Prototype / Pilot Disclaimer Banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-bold text-amber-800 uppercase tracking-wider">Prototype / Pilot Demonstration Data</p>
          <p className="text-xs text-amber-700 mt-0.5">
            The values below are simulated pilot projection targets for MSME funding committee evaluation. They do not represent completed commercial field trials.
          </p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {pilotMetrics.map((m, i) => {
          const percent = Math.min(100, Math.round((m.current / m.target) * 100));
          return (
            <div key={i} className="bg-white rounded-2xl border border-border p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-text-muted uppercase tracking-wider">{m.label}</span>
                <BarChart3 className="w-4 h-4 text-primary" />
              </div>

              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-extrabold text-text-primary">
                  {m.current}{m.unit ? ` ${m.unit}` : ''}
                </span>
                {!m.isPercentage && (
                  <span className="text-xs font-semibold text-text-muted">
                    / {m.target} target
                  </span>
                )}
              </div>

              {/* Progress bar */}
              <div className="w-full bg-surface-alt rounded-full h-2.5 overflow-hidden mb-2">
                <div
                  className="bg-primary h-full rounded-full transition-all duration-500"
                  style={{ width: `${m.isPercentage ? m.current : percent}%` }}
                />
              </div>

              <div className="flex justify-between items-center text-[11px] text-text-muted">
                <span>Progress</span>
                <span className="font-bold text-primary">{m.isPercentage ? `${m.current}%` : `${percent}%`}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
