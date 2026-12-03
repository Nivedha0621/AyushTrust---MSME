import { useState } from 'react';
import { Leaf, Package, Factory, ShieldCheck, Box, QrCode, CheckCircle2 } from 'lucide-react';
import { batches } from '../data';

const stages = [
  { id: 'farmer', title: 'FARMER / COLLECTOR', icon: Leaf, desc: 'Geo-tagged raw material collection in Uttarakhand with digital lot assignment.' },
  { id: 'raw', title: 'RAW MATERIAL', icon: Box, desc: 'Quality inspection, weight verification (50 kg Ashwagandha), and raw material QR assignment.' },
  { id: 'msme', title: 'MSME RECEIVING', icon: Factory, desc: 'Receipt at Demo Herbal Manufacturing MSME facility with batch registration AT-2026-001.' },
  { id: 'mfg', title: 'MANUFACTURING', icon: Package, desc: 'Processing into Ashwagandha Capsules under strict MSME operational logging.' },
  { id: 'compliance', title: 'COMPLIANCE', icon: ShieldCheck, desc: 'AYUSH / GMP checklist verification and compliance report generation.' },
  { id: 'packaging', title: 'PACKAGING', icon: QrCode, desc: 'Final packaging with unique tamper-evident batch QR code.' },
  { id: 'consumer', title: 'CONSUMER', icon: CheckCircle2, desc: 'Public QR verification displaying certified origin and processing history.' },
];

export default function Traceability() {
  const [selectedStage, setSelectedStage] = useState(stages[0].id);
  const activeStageObj = stages.find(s => s.id === selectedStage) || stages[0];

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">Traceability Visualization</h1>
        <p className="text-sm text-text-secondary mt-1">
          Interactive end-to-end supply chain map for Batch <span className="font-mono font-bold text-primary">AT-2026-001</span>.
        </p>
      </div>

      {/* Interactive Timeline */}
      <div className="bg-white rounded-2xl border border-border p-6 mb-6">
        {/* Desktop Horizontal Timeline */}
        <div className="hidden lg:flex items-center justify-between relative mb-8">
          <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-1 bg-border -z-0" />
          {stages.map((stage, i) => {
            const isSelected = stage.id === selectedStage;
            return (
              <button
                key={stage.id}
                onClick={() => setSelectedStage(stage.id)}
                className={`relative z-10 flex flex-col items-center group focus:outline-none`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  isSelected
                    ? 'bg-primary text-white shadow-lg scale-110'
                    : 'bg-surface-alt text-text-secondary hover:bg-primary-50 hover:text-primary border border-border'
                }`}>
                  <stage.icon className="w-5 h-5" />
                </div>
                <span className={`text-[10px] font-bold mt-2 text-center max-w-[80px] leading-tight ${
                  isSelected ? 'text-primary font-bold' : 'text-text-muted'
                }`}>
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden flex flex-col gap-3 mb-6">
          {stages.map(stage => {
            const isSelected = stage.id === selectedStage;
            return (
              <button
                key={stage.id}
                onClick={() => setSelectedStage(stage.id)}
                className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                  isSelected ? 'bg-primary-50 border-primary text-primary-800' : 'bg-white border-border text-text-secondary'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  isSelected ? 'bg-primary text-white' : 'bg-surface-alt text-text-muted'
                }`}>
                  <stage.icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold">{stage.title}</span>
              </button>
            );
          })}
        </div>

        {/* Stage Detailed Record */}
        <div className="bg-surface-alt rounded-xl p-6 border border-border animate-fade-in">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center">
              <activeStageObj.icon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-text-primary">{activeStageObj.title}</h2>
              <p className="text-xs text-text-muted">Stage Detail Record</p>
            </div>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">{activeStageObj.desc}</p>

          <div className="grid sm:grid-cols-3 gap-3 pt-4 border-t border-border text-xs">
            <div className="bg-white p-3 rounded-lg border border-border">
              <span className="text-text-muted block mb-0.5 font-medium">Batch ID</span>
              <span className="font-mono font-bold text-primary">{batches[0].id}</span>
            </div>
            <div className="bg-white p-3 rounded-lg border border-border">
              <span className="text-text-muted block mb-0.5 font-medium">Product</span>
              <span className="font-semibold text-text-primary">{batches[0].product}</span>
            </div>
            <div className="bg-white p-3 rounded-lg border border-border">
              <span className="text-text-muted block mb-0.5 font-medium">Raw Material</span>
              <span className="font-semibold text-text-primary">{batches[0].rawMaterialName} ({batches[0].source})</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
