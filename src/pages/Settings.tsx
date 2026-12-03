import { Shield, Lock, Eye, Key, Users } from 'lucide-react';

export default function Settings() {
  return (
    <div className="animate-fade-in max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">Settings & Security</h1>
        <p className="text-sm text-text-secondary mt-1">Role-based access control and privacy configurations.</p>
      </div>

      <div className="space-y-6">
        {/* Role-Based Access Control */}
        <div className="bg-white rounded-2xl border border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg bg-primary-50 flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-base font-bold text-text-primary">Role-Based Access Control</h2>
              <p className="text-xs text-text-muted">Simulated user roles and permissions</p>
            </div>
          </div>

          <div className="space-y-3">
            <RoleRow role="MSME Admin" desc="Full access to raw materials, batch creation, compliance checks, and report generation." active />
            <RoleRow role="Field Staff / Collector" desc="Access restricted to scanning and logging raw material collection data." active={false} />
            <RoleRow role="Consumer" desc="Public access restricted to verified non-confidential product origin metrics." active={false} />
          </div>
        </div>

        {/* Security & Privacy */}
        <div className="bg-white rounded-2xl border border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg bg-primary-50 flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-base font-bold text-text-primary">Data Security & Privacy Controls</h2>
              <p className="text-xs text-text-muted">Protection of proprietary manufacturing formulas</p>
            </div>
          </div>

          <div className="space-y-3 text-xs text-text-secondary">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-surface-alt">
              <Lock className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-text-primary">Protected Batch Information</p>
                <p className="mt-0.5">Proprietary processing parameters, exact formulation ratios, and internal costs are encrypted and never exposed.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-xl bg-surface-alt">
              <Eye className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-text-primary">Consumer-Facing Limited Information</p>
                <p className="mt-0.5">Consumers only see verified source region, raw material species, batch manufacturing date, and compliance verification status.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RoleRow({ role, desc, active }: { role: string; desc: string; active: boolean }) {
  return (
    <div className="flex items-start justify-between p-3.5 rounded-xl border border-border bg-surface-alt">
      <div>
        <span className="text-xs font-bold text-text-primary">{role}</span>
        <p className="text-xs text-text-muted mt-0.5">{desc}</p>
      </div>
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
        active ? 'bg-primary-100 text-primary-800' : 'bg-gray-200 text-gray-600'
      }`}>
        {active ? 'Active Session' : 'Demo Role'}
      </span>
    </div>
  );
}
