import { Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './components/DashboardLayout';
import Dashboard from './pages/Dashboard';
import RawMaterials from './pages/RawMaterials';
import AddRawMaterial from './pages/AddRawMaterial';
import Batches from './pages/Batches';
import BatchDetail from './pages/BatchDetail';
import Compliance from './pages/Compliance';
import ComplianceReport from './pages/ComplianceReport';
import ProductQR from './pages/ProductQR';
import QRVerification from './pages/QRVerification';
import ConsumerVerification from './pages/ConsumerVerification';
import Reports from './pages/Reports';
import PilotMetrics from './pages/PilotMetrics';
import Settings from './pages/Settings';
import Traceability from './pages/Traceability';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage onLogin={() => setIsLoggedIn(true)} />} />
      <Route path="/verify/:batchId" element={<ConsumerVerification />} />
      <Route path="/consumer" element={<ConsumerVerification />} />
      <Route
        path="/app"
        element={isLoggedIn ? <DashboardLayout /> : <Navigate to="/login" replace />}
      >
        <Route index element={<Dashboard />} />
        <Route path="raw-materials" element={<RawMaterials />} />
        <Route path="raw-materials/add" element={<AddRawMaterial />} />
        <Route path="batches" element={<Batches />} />
        <Route path="batches/:batchId" element={<BatchDetail />} />
        <Route path="compliance" element={<Compliance />} />
        <Route path="compliance/report/:batchId" element={<ComplianceReport />} />
        <Route path="qr-verification" element={<QRVerification />} />
        <Route path="product-qr/:batchId" element={<ProductQR />} />
        <Route path="reports" element={<Reports />} />
        <Route path="pilot-metrics" element={<PilotMetrics />} />
        <Route path="settings" element={<Settings />} />
        <Route path="traceability" element={<Traceability />} />
      </Route>
    </Routes>
  );
}
