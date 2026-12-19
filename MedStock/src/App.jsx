
import { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Medicines from "./pages/Medicines";
import Suppliers from "./pages/Suppliers";
import StockManagement from "./pages/StockManagement";
import ExpiryAlerts from "./pages/ExpiryAlerts";
import StockStatus from "./pages/StockStatus";
import Transactions from "./pages/Transactions";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import "./App.css";

// Placeholder pages for sections not developed yet
function PlaceholderPage({ title }) {
  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>{title}</h1>
          <p>
            Manage and monitor your {title.toLowerCase()}.
          </p>
        </div>
      </div>

      <div className="placeholder-card">
        <h2>{title}</h2>
        <p>
          This section will be developed in the upcoming steps.
        </p>
      </div>
    </div>
  );
}

// Main Application Layout
function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleMenuClick = () => {
    setSidebarOpen((previous) => !previous);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="app-layout">

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <div
        className={
          sidebarOpen
            ? "sidebar-wrapper open"
            : "sidebar-wrapper"
        }
      >
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="main-area">

        <Navbar onMenuClick={handleMenuClick} />

        <div onClick={closeSidebar}>

          <Routes>

            {/* Dashboard */}
            <Route
              path="/"
              element={<Dashboard />}
            />

            {/* Medicine Management */}
            <Route
              path="/medicines"
              element={<Medicines />}
            />

            {/* Supplier Management */}
            <Route
              path="/suppliers"
              element={<Suppliers />}
            />

            {/* Stock Management */}
            <Route
              path="/stock"
              element={<StockManagement />}
            />

            {/* Stock Status */}
            <Route
              path="/stock-status"
              element={<StockStatus />}
            />

            {/* Expiry Alerts */}
            <Route
              path="/expiry-alerts"
              element={<ExpiryAlerts />}
            />

            {/* Transaction History */}
            <Route
              path="/transactions"
              element={<Transactions />}
            />

            {/* Reports Dashboard */}
            <Route
              path="/reports"
              element={<Reports />}
            />

            {/* Page Not Found */}
            <Route
              path="*"
              element={<PlaceholderPage title="Page Not Found" />}
            />
            
            <Route path="/settings" element={<Settings />} />
          </Routes>

        </div>

      </main>

    </div>
  );
}

// Root Application
function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
