import { useNavigate } from 'react-router-dom';
import {
  Leaf, Package, ShieldCheck, QrCode, ArrowRight,
  Search, FileText, Users, CheckCircle2, Scan
} from 'lucide-react';

const features = [
  {
    icon: Package,
    title: 'Batch Traceability',
    desc: 'Track raw materials and finished batches with complete digital trails from source to shelf.',
  },
  {
    icon: ShieldCheck,
    title: 'GMP / AYUSH Compliance Support',
    desc: 'Organize compliance-related records, run checklists, and generate audit-ready reports.',
  },
  {
    icon: QrCode,
    title: 'Consumer QR Verification',
    desc: 'Let consumers verify permitted product and batch information with a simple QR scan.',
  },
];

const steps = [
  { icon: Leaf, title: 'Source Tagging', desc: 'Tag raw materials at the point of collection with QR codes.' },
  { icon: Package, title: 'MSME Batch Logging', desc: 'Log manufacturing batches with full raw-material linkage.' },
  { icon: Search, title: 'Traceability', desc: 'Track every ingredient from field to finished product.' },
  { icon: ShieldCheck, title: 'Compliance Check', desc: 'Run GMP/AYUSH compliance checklists on each batch.' },
  { icon: Scan, title: 'Product QR', desc: 'Generate QR codes for finished products with verification URLs.' },
  { icon: CheckCircle2, title: 'Consumer Verification', desc: 'Consumers scan QR to verify product origin and traceability.' },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-primary-800 tracking-tight">AYUSHTRUST</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/consumer')}
              className="hidden sm:inline-flex text-sm font-medium text-text-secondary hover:text-primary transition-colors px-3 py-2"
            >
              Verify Product
            </button>
            <button
              onClick={() => navigate('/login')}
              className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors shadow-sm"
            >
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-100/50" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary-100/30 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary-100/60 text-primary-700 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 animate-fade-in">
              <Leaf className="w-3.5 h-3.5" />
              AYUSH / Herbal Manufacturing Traceability
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-primary leading-tight tracking-tight mb-5 animate-fade-in">
              <span className="text-primary">AYUSHTRUST</span>
            </h1>

            <p className="text-lg sm:text-xl text-text-secondary font-medium mb-3 animate-fade-in" style={{animationDelay: '0.1s'}}>
              Digital Traceability & Compliance Backbone
              <br className="hidden sm:inline" /> for AYUSH / Herbal Manufacturing MSMEs
            </p>

            <p className="text-base sm:text-lg text-primary-600 font-medium italic mb-10 animate-fade-in" style={{animationDelay: '0.15s'}}>
              "From farmer's field to pharmacy shelf — one QR-verified trail of trust."
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in" style={{animationDelay: '0.2s'}}>
              <button
                onClick={() => navigate('/login')}
                className="w-full sm:w-auto bg-primary text-white px-8 py-3.5 rounded-xl text-base font-bold hover:bg-primary-dark transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                Explore Demo
                <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href="#how-it-works"
                className="w-full sm:w-auto border-2 border-primary/20 text-primary-700 px-8 py-3.5 rounded-xl text-base font-bold hover:bg-primary-50 transition-all flex items-center justify-center gap-2"
              >
                See How It Works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 sm:py-20 bg-surface-alt">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-3">
              Core Capabilities
            </h2>
            <p className="text-text-secondary max-w-lg mx-auto">
              Everything an AYUSH MSME needs for digital traceability and compliance support.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 stagger-children">
            {features.map((f, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-border hover:border-primary-200 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-5 group-hover:bg-primary-100 transition-colors">
                  <f.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2">{f.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-3">
              How It Works
            </h2>
            <p className="text-text-secondary max-w-lg mx-auto">
              Six simple steps from raw material sourcing to consumer verification.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
            {steps.map((s, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-5 rounded-xl border border-border hover:border-primary-200 hover:bg-primary-50/30 transition-all duration-300"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">{i + 1}</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-text-primary mb-1">{s.title}</h3>
                  <p className="text-xs text-text-secondary leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 sm:py-20 bg-surface-alt">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4">
            Built for AYUSH and Herbal MSMEs
          </h2>
          <p className="text-text-secondary leading-relaxed mb-8">
            AyushTrust is designed as a lightweight, mobile-first traceability and compliance support
            platform for small and medium AYUSH/herbal manufacturers. It helps bridge the gap between
            traditional herbal manufacturing and modern digital compliance requirements.
          </p>
          <button
            onClick={() => navigate('/login')}
            className="bg-primary text-white px-8 py-3 rounded-xl text-base font-bold hover:bg-primary-dark transition-all shadow-lg hover:shadow-xl"
          >
            Try the Demo
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-900 text-white py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <Leaf className="w-4 h-4 text-white" />
              </div>
              <span className="text-base font-bold tracking-tight">AYUSHTRUST</span>
            </div>
            <p className="text-primary-200 text-xs text-center">
              Prototype / Demo — Not for production use. All data shown is simulated.
            </p>
            <button
              onClick={() => navigate('/consumer')}
              className="text-sm text-primary-200 hover:text-white transition-colors"
            >
              Consumer Verification →
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
