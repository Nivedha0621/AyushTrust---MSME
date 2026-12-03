// ──────────────────────────────────────────────
// AyushTrust — Mock Data & Types
// ──────────────────────────────────────────────

export interface RawMaterial {
  id: string;
  name: string;
  species: string;
  quantity: number;
  unit: string;
  source: string;
  supplier: string;
  collectionDate: string;
  gps: string;
  status: 'Verified' | 'Pending' | 'Rejected';
  batchLink: string | null;
}

export interface BatchStage {
  name: string;
  date: string;
  status: 'Completed' | 'In Progress' | 'Pending';
  user: string;
}

export interface Batch {
  id: string;
  product: string;
  rawMaterialId: string;
  rawMaterialName: string;
  source: string;
  supplier: string;
  quantity: string;
  manufacturingDate: string;
  stages: BatchStage[];
  currentStage: string;
  status: 'Active' | 'Completed' | 'Compliance Review';
  complianceStatus: 'Compliant' | 'Needs Review' | 'Missing Information';
  qrGenerated: boolean;
}

export interface ComplianceItem {
  label: string;
  checked: boolean;
  category: string;
}

export interface ComplianceCheck {
  batchId: string;
  items: ComplianceItem[];
  status: 'Compliant' | 'Needs Review' | 'Missing Information';
  completed: number;
  needsReview: number;
  missing: number;
}

export interface PilotMetric {
  label: string;
  current: number;
  target: number;
  unit: string;
  isPercentage?: boolean;
}

// ── Raw Materials ──

export const rawMaterials: RawMaterial[] = [
  {
    id: 'RM-001',
    name: 'Ashwagandha',
    species: 'Withania somnifera',
    quantity: 50,
    unit: 'kg',
    source: 'Uttarakhand',
    supplier: 'Demo Collector',
    collectionDate: '20 Aug 2026',
    gps: '30.0668° N, 79.0193° E',
    status: 'Verified',
    batchLink: 'AT-2026-001',
  },
  {
    id: 'RM-002',
    name: 'Turmeric',
    species: 'Curcuma longa',
    quantity: 100,
    unit: 'kg',
    source: 'Kerala',
    supplier: 'Kerala Agri Coop',
    collectionDate: '21 Aug 2026',
    gps: '10.8505° N, 76.2711° E',
    status: 'Verified',
    batchLink: 'AT-2026-003',
  },
  {
    id: 'RM-003',
    name: 'Neem',
    species: 'Azadirachta indica',
    quantity: 40,
    unit: 'kg',
    source: 'Rajasthan',
    supplier: 'Rajasthan Herbs',
    collectionDate: '22 Aug 2026',
    gps: '26.9124° N, 75.7873° E',
    status: 'Pending',
    batchLink: null,
  },
  {
    id: 'RM-004',
    name: 'Herbal Mix',
    species: 'Multiple',
    quantity: 30,
    unit: 'kg',
    source: 'Gujarat',
    supplier: 'Gujarat Natural',
    collectionDate: '23 Aug 2026',
    gps: '22.2587° N, 71.1924° E',
    status: 'Verified',
    batchLink: 'AT-2026-002',
  },
];

// ── Batches ──

export const batches: Batch[] = [
  {
    id: 'AT-2026-001',
    product: 'Ashwagandha Capsules',
    rawMaterialId: 'RM-001',
    rawMaterialName: 'Ashwagandha',
    source: 'Uttarakhand',
    supplier: 'Demo Collector',
    quantity: '50 kg',
    manufacturingDate: '25 Aug 2026',
    currentStage: 'Manufacturing',
    status: 'Active',
    complianceStatus: 'Compliant',
    qrGenerated: true,
    stages: [
      { name: 'Raw Material Received', date: '20 Aug 2026', status: 'Completed', user: 'Field Staff' },
      { name: 'Batch Created', date: '25 Aug 2026', status: 'Completed', user: 'MSME Admin' },
      { name: 'Manufacturing Started', date: '25 Aug 2026', status: 'Completed', user: 'MSME Admin' },
      { name: 'Quality Information Added', date: '26 Aug 2026', status: 'Completed', user: 'Quality Officer' },
      { name: 'Compliance Checked', date: '26 Aug 2026', status: 'Completed', user: 'Compliance Officer' },
      { name: 'Finished Product', date: '27 Aug 2026', status: 'In Progress', user: 'MSME Admin' },
      { name: 'QR Issued', date: '', status: 'Pending', user: '' },
    ],
  },
  {
    id: 'AT-2026-002',
    product: 'Herbal Digestive Powder',
    rawMaterialId: 'RM-004',
    rawMaterialName: 'Herbal Mix',
    source: 'Gujarat',
    supplier: 'Gujarat Natural',
    quantity: '30 kg',
    manufacturingDate: '24 Aug 2026',
    currentStage: 'Completed',
    status: 'Completed',
    complianceStatus: 'Compliant',
    qrGenerated: true,
    stages: [
      { name: 'Raw Material Received', date: '23 Aug 2026', status: 'Completed', user: 'Field Staff' },
      { name: 'Batch Created', date: '24 Aug 2026', status: 'Completed', user: 'MSME Admin' },
      { name: 'Manufacturing Started', date: '24 Aug 2026', status: 'Completed', user: 'MSME Admin' },
      { name: 'Quality Information Added', date: '24 Aug 2026', status: 'Completed', user: 'Quality Officer' },
      { name: 'Compliance Checked', date: '25 Aug 2026', status: 'Completed', user: 'Compliance Officer' },
      { name: 'Finished Product', date: '25 Aug 2026', status: 'Completed', user: 'MSME Admin' },
      { name: 'QR Issued', date: '25 Aug 2026', status: 'Completed', user: 'MSME Admin' },
    ],
  },
  {
    id: 'AT-2026-003',
    product: 'Turmeric Tablets',
    rawMaterialId: 'RM-002',
    rawMaterialName: 'Turmeric',
    source: 'Kerala',
    supplier: 'Kerala Agri Coop',
    quantity: '100 kg',
    manufacturingDate: '23 Aug 2026',
    currentStage: 'Compliance Review',
    status: 'Compliance Review',
    complianceStatus: 'Needs Review',
    qrGenerated: false,
    stages: [
      { name: 'Raw Material Received', date: '21 Aug 2026', status: 'Completed', user: 'Field Staff' },
      { name: 'Batch Created', date: '23 Aug 2026', status: 'Completed', user: 'MSME Admin' },
      { name: 'Manufacturing Started', date: '23 Aug 2026', status: 'Completed', user: 'MSME Admin' },
      { name: 'Quality Information Added', date: '24 Aug 2026', status: 'Completed', user: 'Quality Officer' },
      { name: 'Compliance Checked', date: '', status: 'In Progress', user: 'Compliance Officer' },
      { name: 'Finished Product', date: '', status: 'Pending', user: '' },
      { name: 'QR Issued', date: '', status: 'Pending', user: '' },
    ],
  },
  {
    id: 'AT-2026-004',
    product: 'Neem Capsules',
    rawMaterialId: 'RM-003',
    rawMaterialName: 'Neem',
    source: 'Rajasthan',
    supplier: 'Rajasthan Herbs',
    quantity: '40 kg',
    manufacturingDate: '26 Aug 2026',
    currentStage: 'Batch Created',
    status: 'Active',
    complianceStatus: 'Missing Information',
    qrGenerated: false,
    stages: [
      { name: 'Raw Material Received', date: '22 Aug 2026', status: 'Completed', user: 'Field Staff' },
      { name: 'Batch Created', date: '26 Aug 2026', status: 'Completed', user: 'MSME Admin' },
      { name: 'Manufacturing Started', date: '', status: 'Pending', user: '' },
      { name: 'Quality Information Added', date: '', status: 'Pending', user: '' },
      { name: 'Compliance Checked', date: '', status: 'Pending', user: '' },
      { name: 'Finished Product', date: '', status: 'Pending', user: '' },
      { name: 'QR Issued', date: '', status: 'Pending', user: '' },
    ],
  },
];

// ── Compliance ──

export const getComplianceForBatch = (batchId: string): ComplianceCheck => {
  const batch = batches.find(b => b.id === batchId);
  const items: ComplianceItem[] = [
    { label: 'Source recorded', checked: true, category: 'Raw Material Documentation' },
    { label: 'Quantity recorded', checked: true, category: 'Raw Material Documentation' },
    { label: 'Batch number recorded', checked: true, category: 'Raw Material Documentation' },
    { label: 'Collection date recorded', checked: true, category: 'Raw Material Documentation' },
    { label: 'Manufacturing date', checked: true, category: 'Manufacturing Record' },
    { label: 'Batch ID', checked: true, category: 'Manufacturing Record' },
    { label: 'Processing stage', checked: true, category: 'Manufacturing Record' },
    { label: 'Required quality information', checked: batch?.complianceStatus === 'Compliant', category: 'Manufacturing Record' },
    { label: 'Batch traceability', checked: true, category: 'Documentation' },
    { label: 'Product information', checked: true, category: 'Documentation' },
    { label: 'Supporting document uploaded', checked: batch?.complianceStatus === 'Compliant', category: 'Documentation' },
  ];

  const completed = items.filter(i => i.checked).length;
  const missing = items.filter(i => !i.checked).length;
  const needsReview = missing > 0 ? Math.min(missing, 2) : 0;

  return {
    batchId: batchId,
    items,
    status: batch?.complianceStatus || 'Needs Review',
    completed,
    needsReview,
    missing: missing - needsReview,
  };
};

// ── Pilot Metrics ──

export const pilotMetrics: PilotMetric[] = [
  { label: 'MSMEs Onboarded', current: 12, target: 20, unit: '' },
  { label: 'Batches Traced', current: 326, target: 500, unit: '' },
  { label: 'Record Search Time Reduction', current: 72, target: 90, unit: '%', isPercentage: true },
  { label: 'Average Batch Trace Time', current: 4, target: 4, unit: 'minutes' },
  { label: 'QR Verifications', current: 342, target: 500, unit: '' },
  { label: 'Compliance Reports Generated', current: 87, target: 150, unit: '' },
];

// ── Dashboard Stats ──

export const dashboardStats = {
  totalRawMaterials: 128,
  activeBatches: 24,
  completedBatches: 104,
  complianceReports: 87,
  qrVerifications: 342,
};
