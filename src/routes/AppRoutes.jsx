import { Routes, Route } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout.jsx";
import ModuleLayout from "../components/layout/ModuleLayout.jsx";

import HomePage from "../pages/HomePage.jsx";
import ArPage from "../pages/modules/ArPage.jsx";
import ApPage from "../pages/modules/ApPage.jsx";
import LoansPage from "../pages/modules/LoansPage.jsx";
import InvestmentsPage from "../pages/modules/InvestmentsPage.jsx";
import TreasuryPage from "../pages/modules/TreasuryPage.jsx";
import TaxPage from "../pages/modules/TaxPage.jsx";
import PayrollPage from "../pages/modules/PayrollPage.jsx";

import WorkbenchPage from "../pages/WorkbenchPage.jsx";
import SimulatorPage from "../pages/SimulatorPage.jsx";
import OptimizerPage from "../pages/OptimizerPage.jsx";
import RecommendationsPage from "../pages/RecommendationsPage.jsx";
import AdminPage from "../pages/AdminPage.jsx";
import NotFoundPage from "../pages/NotFoundPage.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route element={<ModuleLayout />}>
          <Route path="/modules/ar" element={<ArPage />} />
          <Route path="/modules/ap" element={<ApPage />} />
          <Route path="/modules/loans" element={<LoansPage />} />
          <Route path="/modules/investments" element={<InvestmentsPage />} />
          <Route path="/modules/treasury" element={<TreasuryPage />} />
          <Route path="/modules/tax" element={<TaxPage />} />
          <Route path="/modules/payroll" element={<PayrollPage />} />
        </Route>
        <Route path="/workbench" element={<WorkbenchPage />} />
        <Route path="/simulator" element={<SimulatorPage />} />
        <Route path="/optimizer" element={<OptimizerPage />} />
        <Route path="/recommendations" element={<RecommendationsPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
