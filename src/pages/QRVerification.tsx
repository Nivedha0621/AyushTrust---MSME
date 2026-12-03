import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scan, Camera, QrCode } from 'lucide-react';

export default function QRVerification() {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(false);

  const handleDemoScan = (batchId: string) => {
    setScanning(true);
    setTimeout(() => {
      navigate(`/verify/${batchId}`);
    }, 800);
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">QR Verification</h1>
        <p className="text-sm text-text-secondary mt-1">Scan a product or raw-material QR code to verify information.</p>
      </div>

      <div className="max-w-lg mx-auto">
        {/* Scanner simulation */}
        <div className="bg-white rounded-2xl border border-border p-8 text-center mb-6">
          <div className="w-48 h-48 mx-auto border-2 border-dashed border-primary-200 rounded-2xl flex items-center justify-center bg-primary-50/30 mb-6 relative overflow-hidden">
            {scanning ? (
              <div className="flex flex-col items-center gap-3">
                <svg className="animate-spin w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
                <span className="text-sm text-primary font-medium">Scanning...</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <Camera className="w-10 h-10 text-primary/40" />
                <span className="text-xs text-text-muted">Point camera at QR code</span>
              </div>
            )}

            {/* Corner markers */}
            <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-primary rounded-tl" />
            <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-primary rounded-tr" />
            <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-primary rounded-bl" />
            <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-primary rounded-br" />
          </div>

          <h2 className="text-base font-bold text-text-primary mb-2">Scan Product QR</h2>
          <p className="text-sm text-text-secondary mb-6">
            Use the demo buttons below to simulate scanning a product QR code.
          </p>

          {/* Demo scan buttons */}
          <div className="space-y-3">
            <button
              onClick={() => handleDemoScan('AT-2026-001')}
              disabled={scanning}
              className="w-full flex items-center justify-center gap-2 bg-primary text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-primary-dark transition-all shadow-md disabled:opacity-60"
            >
              <Scan className="w-4 h-4" />
              Scan Demo Batch AT-2026-001
            </button>
            <button
              onClick={() => handleDemoScan('AT-2026-002')}
              disabled={scanning}
              className="w-full flex items-center justify-center gap-2 bg-white border border-border text-text-primary px-5 py-3 rounded-xl text-sm font-semibold hover:bg-surface-alt transition-all disabled:opacity-60"
            >
              <QrCode className="w-4 h-4" />
              Scan Demo Batch AT-2026-002
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-text-muted">
          In the production version, this will use the device camera to scan QR codes in real-time.
        </p>
      </div>
    </div>
  );
}
