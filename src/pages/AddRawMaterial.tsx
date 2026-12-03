import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { CheckCircle2, ArrowLeft, Package, Eye } from 'lucide-react';

export default function AddRawMaterial() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    species: '',
    quantity: '',
    unit: 'kg',
    supplier: '',
    source: '',
    collectionDate: '',
    gps: '',
    batchLot: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const update = (key: string, value: string) => setForm(f => ({ ...f, [key]: value }));

  if (submitted) {
    return (
      <div className="animate-scale-in max-w-lg mx-auto">
        <div className="bg-white rounded-2xl border border-border p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-8 h-8 text-emerald-500" />
          </div>
          <h2 className="text-xl font-bold text-text-primary mb-1">Successfully Registered</h2>
          <p className="text-sm text-text-secondary mb-6">This raw-material batch is now digitally traceable.</p>

          <div className="bg-surface-alt rounded-xl p-4 mb-6 text-left">
            <p className="text-xs text-text-muted font-medium mb-1">Raw Material ID</p>
            <p className="text-lg font-bold font-mono text-primary">RM-004</p>
          </div>

          <div className="bg-white border border-border rounded-xl p-6 mb-6 inline-block">
            <QRCodeSVG
              value="https://demo.ayushtrust.in/verify/RM-004"
              size={160}
              bgColor="#ffffff"
              fgColor="#0f766e"
              level="M"
              includeMargin
            />
            <p className="text-xs text-text-muted mt-2">Source QR Code</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate('/app/raw-materials')}
              className="flex-1 flex items-center justify-center gap-2 bg-white border border-border text-text-primary px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-surface-alt transition-all"
            >
              <Eye className="w-4 h-4" />
              View Record
            </button>
            <button
              onClick={() => navigate('/app/batches')}
              className="flex-1 flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary-dark transition-all shadow-md"
            >
              <Package className="w-4 h-4" />
              Create Manufacturing Batch
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <button
        onClick={() => navigate('/app/raw-materials')}
        className="flex items-center gap-2 text-sm text-text-secondary hover:text-primary mb-4"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Raw Materials
      </button>

      <div className="bg-white rounded-2xl border border-border p-6 sm:p-8">
        <h1 className="text-xl font-bold text-text-primary mb-1">Add Raw Material</h1>
        <p className="text-sm text-text-secondary mb-6">Register a new raw material with source traceability.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Raw Material Name" value={form.name} onChange={v => update('name', v)} placeholder="e.g., Ashwagandha" required />
            <Field label="Species" value={form.species} onChange={v => update('species', v)} placeholder="e.g., Withania somnifera" />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="Quantity" value={form.quantity} onChange={v => update('quantity', v)} placeholder="e.g., 50" type="number" required />
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">Unit</label>
              <select
                value={form.unit}
                onChange={e => update('unit', e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all bg-white"
              >
                <option>kg</option>
                <option>g</option>
                <option>liters</option>
                <option>units</option>
              </select>
            </div>
            <Field label="Collection Date" value={form.collectionDate} onChange={v => update('collectionDate', v)} type="date" required />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Supplier / Collector" value={form.supplier} onChange={v => update('supplier', v)} placeholder="e.g., Demo Collector" required />
            <Field label="Source Location" value={form.source} onChange={v => update('source', v)} placeholder="e.g., Uttarakhand" required />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="GPS Location" value={form.gps} onChange={v => update('gps', v)} placeholder="e.g., 30.0668° N, 79.0193° E" />
            <Field label="Batch / Lot Number" value={form.batchLot} onChange={v => update('batchLot', v)} placeholder="Auto-assigned if empty" />
          </div>

          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={() => navigate('/app/raw-materials')}
              className="flex-1 border border-border text-text-secondary px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-surface-alt transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-primary text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-primary-dark transition-all shadow-md"
            >
              Generate Source QR
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label, value, onChange, placeholder, type = 'text', required = false,
}: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; type?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-text-primary mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full px-4 py-2.5 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all"
        placeholder={placeholder}
        required={required}
      />
    </div>
  );
}
