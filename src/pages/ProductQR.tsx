import { useParams, useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { batches } from '../data';
import { ArrowLeft, Download, Printer, ExternalLink } from 'lucide-react';

export default function ProductQR() {
  const { batchId } = useParams();
  const navigate = useNavigate();
  const batch = batches.find(b => b.id === batchId) || batches[0];
  const verifyUrl = `demo.ayushtrust.in/verify/${batch.id}`;

  return (
    <div className="animate-fade-in">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-text-secondary hover:text-primary mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-2xl border border-border p-8 text-center">
          <h1 className="text-xl font-bold text-text-primary mb-1">Product QR</h1>
          <p className="text-sm text-text-secondary mb-6">Generated QR code for product verification</p>

          <div className="bg-surface-alt rounded-xl p-4 mb-6">
            <div className="grid grid-cols-2 gap-3 text-left text-sm">
              <div>
                <p className="text-xs text-text-muted font-medium">Batch ID</p>
                <p className="font-mono font-semibold text-primary">{batch.id}</p>
              </div>
              <div>
                <p className="text-xs text-text-muted font-medium">Product</p>
                <p className="font-medium text-text-primary">{batch.product}</p>
              </div>
            </div>
          </div>

          {/* QR Code */}
          <div className="bg-white border-2 border-dashed border-primary-200 rounded-2xl p-8 mb-6 inline-block">
            <QRCodeSVG
              value={`https://${verifyUrl}`}
              size={220}
              bgColor="#ffffff"
              fgColor="#0f766e"
              level="H"
              includeMargin
            />
          </div>

          <p className="text-sm font-medium text-text-secondary mb-2">Scan to verify product information</p>

          <div className="bg-surface-alt rounded-lg p-3 mb-6">
            <p className="text-xs text-text-muted font-medium mb-0.5">Product Verification URL</p>
            <p className="text-sm font-mono text-primary font-medium">{verifyUrl}</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => {
                // Create a canvas from the QR SVG for download
                const svg = document.querySelector('.qr-container svg');
                window.print();
              }}
              className="flex-1 flex items-center justify-center gap-2 bg-white border border-border text-text-primary px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-surface-alt transition-all"
            >
              <Download className="w-4 h-4" />
              Download QR
            </button>
            <button
              onClick={() => window.print()}
              className="flex-1 flex items-center justify-center gap-2 bg-white border border-border text-text-primary px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-surface-alt transition-all"
            >
              <Printer className="w-4 h-4" />
              Print QR
            </button>
          </div>

          <button
            onClick={() => navigate(`/verify/${batch.id}`)}
            className="w-full mt-3 flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary-dark transition-all shadow-md"
          >
            <ExternalLink className="w-4 h-4" />
            Preview Consumer View
          </button>
        </div>
      </div>
    </div>
  );
}
