import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { batches } from '../data';
import {
  Leaf, CheckCircle2, ShieldCheck, MapPin, Calendar,
  Package, Factory, Camera, Scan, QrCode
} from 'lucide-react';

export default function ConsumerVerification() {
  const { batchId } = useParams();
  const navigate = useNavigate();

  // If batchId was provided via URL (e.g. /verify/AT-2026-001), skip straight to results
  const [scannedBatchId, setScannedBatchId] = useState<string | null>(batchId || null);
  const [scanning, setScanning] = useState(false);

  const handleDemoScan = (id: string) => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setScannedBatchId(id);
    }, 1200);
  };

  // ─── QR SCAN SCREEN ───
  if (!scannedBatchId) {
    return (
      <div className="min-h-screen bg-surface-alt">
        <ConsumerHeader navigate={navigate} />

        <main className="max-w-md mx-auto px-4 pt-8 pb-12 animate-fade-in">
          {/* Scanner Area */}
          <div className="bg-white rounded-2xl border border-border p-8 text-center mb-6 shadow-sm">
            <div className="w-52 h-52 mx-auto border-2 border-dashed border-primary-200 rounded-2xl flex items-center justify-center bg-primary-50/30 mb-6 relative overflow-hidden">
              {scanning ? (
                <div className="flex flex-col items-center gap-3">
                  <svg className="animate-spin w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  <span className="text-sm text-primary font-semibold">Reading QR…</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Camera className="w-12 h-12 text-primary/30" />
                  <span className="text-xs text-text-muted px-4 leading-relaxed">
                    Point your camera at the product QR code
                  </span>
                </div>
              )}

              {/* Corner scan markers */}
              <div className="absolute top-3 left-3 w-7 h-7 border-t-[3px] border-l-[3px] border-primary rounded-tl-md" />
              <div className="absolute top-3 right-3 w-7 h-7 border-t-[3px] border-r-[3px] border-primary rounded-tr-md" />
              <div className="absolute bottom-3 left-3 w-7 h-7 border-b-[3px] border-l-[3px] border-primary rounded-bl-md" />
              <div className="absolute bottom-3 right-3 w-7 h-7 border-b-[3px] border-r-[3px] border-primary rounded-br-md" />
            </div>

            <h2 className="text-lg font-bold text-text-primary mb-1">Scan Product QR</h2>
            <p className="text-sm text-text-secondary mb-8">
              Scan the QR code on your AYUSH product to verify its authenticity and traceability.
            </p>

            {/* Demo scan buttons */}
            <div className="space-y-3">
              <button
                onClick={() => handleDemoScan('AT-2026-001')}
                disabled={scanning}
                className="w-full flex items-center justify-center gap-2 bg-primary text-white px-5 py-3.5 rounded-xl text-sm font-bold hover:bg-primary-dark transition-all shadow-lg disabled:opacity-60"
              >
                <Scan className="w-4 h-4" />
                Scan Demo — Ashwagandha Capsules
              </button>
              <button
                onClick={() => handleDemoScan('AT-2026-002')}
                disabled={scanning}
                className="w-full flex items-center justify-center gap-2 bg-white border border-border text-text-primary px-5 py-3 rounded-xl text-sm font-semibold hover:bg-surface-alt transition-all disabled:opacity-60"
              >
                <QrCode className="w-4 h-4" />
                Scan Demo — Herbal Digestive Powder
              </button>
              <button
                onClick={() => handleDemoScan('AT-2026-003')}
                disabled={scanning}
                className="w-full flex items-center justify-center gap-2 bg-white border border-border text-text-primary px-5 py-3 rounded-xl text-sm font-semibold hover:bg-surface-alt transition-all disabled:opacity-60"
              >
                <QrCode className="w-4 h-4" />
                Scan Demo — Turmeric Tablets
              </button>
            </div>
          </div>

          <p className="text-center text-[11px] text-text-muted leading-relaxed">
            In production, this page uses your device camera to read QR codes automatically.
            <br />Tap a demo button above to simulate a scan.
          </p>
        </main>
      </div>
    );
  }

  // ─── VERIFICATION RESULT SCREEN ───
  const batch = batches.find(b => b.id === scannedBatchId) || batches[0];
  const timestamp = new Date().toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="min-h-screen bg-surface-alt pb-12">
      <ConsumerHeader navigate={navigate} />

      <main className="max-w-md mx-auto px-4 pt-6 animate-fade-in">
        {/* Verification Status Banner */}
        <div className="bg-emerald-500 text-white rounded-2xl p-6 mb-6 shadow-lg text-center relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-xl" />
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3 backdrop-blur-sm">
            <CheckCircle2 className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-xl font-bold mb-1">Product Record Found</h1>
          <p className="text-xs text-emerald-100 font-medium">Verified Authentic & Traceable</p>
        </div>

        {/* Main Details Card */}
        <div className="bg-white rounded-2xl border border-border p-6 shadow-sm mb-6 space-y-4">
          <div>
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">Product Name</span>
            <h2 className="text-xl font-bold text-text-primary mt-0.5">{batch.product}</h2>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
            <div>
              <p className="text-xs text-text-muted font-medium">Batch ID</p>
              <p className="text-sm font-mono font-bold text-primary mt-0.5">{batch.id}</p>
            </div>
            <div>
              <p className="text-xs text-text-muted font-medium">Manufacturing Date</p>
              <p className="text-sm font-semibold text-text-primary mt-0.5">{batch.manufacturingDate}</p>
            </div>
            <div>
              <p className="text-xs text-text-muted font-medium">Raw Material</p>
              <p className="text-sm font-semibold text-text-primary mt-0.5">{batch.rawMaterialName}</p>
            </div>
            <div>
              <p className="text-xs text-text-muted font-medium">Raw Material Source</p>
              <p className="text-sm font-semibold text-text-primary mt-0.5">{batch.source}</p>
            </div>
          </div>

          <div className="pt-3 border-t border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span className="text-xs font-semibold text-text-primary">Compliance Documentation</span>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              Available
            </span>
          </div>
        </div>

        {/* Visual Journey */}
        <div className="bg-white rounded-2xl border border-border p-6 shadow-sm mb-6">
          <h3 className="text-sm font-bold text-text-primary mb-4 flex items-center gap-2">
            <Package className="w-4 h-4 text-primary" />
            Verified Supply Chain Journey
          </h3>

          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-primary-100">
            <JourneyStage num={1} label="Source" title={batch.source} icon={MapPin} detail="Geo-tagged Collection Site" />
            <JourneyStage num={2} label="Raw Material" title={batch.rawMaterialName} icon={Leaf} detail={`Batch ${batch.rawMaterialId} Verified`} />
            <JourneyStage num={3} label="Manufacturing" title="Demo Herbal Manufacturing MSME" icon={Factory} detail="GMP Documented Facility" />
            <JourneyStage num={4} label="Finished Product" title={batch.product} icon={Calendar} detail={batch.manufacturingDate} />
          </div>
        </div>

        {/* Timestamp & Verification metadata */}
        <div className="bg-surface-alt rounded-xl p-4 border border-border text-center mb-6">
          <p className="text-xs text-text-muted font-medium mb-1">Verification Timestamp</p>
          <p className="text-xs font-mono font-semibold text-text-secondary mb-2">{timestamp}</p>
          <p className="text-[11px] text-text-muted leading-relaxed">
            This information is provided for product traceability and transparency. Confidential manufacturing processes are protected.
          </p>
        </div>

        {/* Scan another product */}
        <button
          onClick={() => setScannedBatchId(null)}
          className="w-full flex items-center justify-center gap-2 bg-white border border-primary/30 text-primary-700 py-3 rounded-xl text-sm font-semibold hover:bg-primary-50 transition-all mb-8"
        >
          <Scan className="w-4 h-4" />
          Scan Another Product
        </button>

        {/* Final Demo Message */}
        <div className="text-center pt-4 border-t border-border">
          <h4 className="text-base font-bold text-primary-800">From Field to Shelf — Verified.</h4>
          <p className="text-xs text-text-secondary mt-1">
            A lightweight traceability and compliance backbone for AYUSH and herbal MSMEs.
          </p>
        </div>
      </main>
    </div>
  );
}

// ─── Shared header ───
function ConsumerHeader({ navigate }: { navigate: (path: string) => void }) {
  return (
    <header className="bg-white border-b border-border sticky top-0 z-30 px-4 py-3">
      <div className="max-w-md mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
            <Leaf className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="text-base font-bold text-primary-800 tracking-tight">AYUSHTRUST</span>
            <p className="text-[10px] text-text-muted font-medium">Product Verification</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/login')}
          className="text-xs font-semibold text-primary hover:text-primary-dark"
        >
          MSME Login →
        </button>
      </div>
    </header>
  );
}

// ─── Journey stage item ───
function JourneyStage({ num, label, title, icon: Icon, detail }: {
  num: number; label: string; title: string; icon: React.ElementType; detail: string;
}) {
  return (
    <div className="relative">
      <div className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-primary flex items-center justify-center text-white text-[10px] font-bold">
        {num}
      </div>
      <div>
        <p className="text-xs font-bold text-primary uppercase tracking-wider">{label}</p>
        <p className="text-sm font-semibold text-text-primary">{title}</p>
        <p className="text-xs text-text-muted flex items-center gap-1 mt-0.5">
          <Icon className="w-3 h-3 text-text-muted" /> {detail}
        </p>
      </div>
    </div>
  );
}
