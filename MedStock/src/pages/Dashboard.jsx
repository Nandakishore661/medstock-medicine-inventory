
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

import {
  Pill,
  Truck,
  PackageCheck,
  AlertTriangle,
  Package,
  TrendingUp,
  Clock,
  ArrowRight,
  CalendarClock,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import StatCard from "../components/StatCard";

import { useMedicines } from "../context/MedicineContext";
import { useSuppliers } from "../context/SupplierContext";
import { useTransactions } from "../context/TransactionContext";

// Medicine status calculation
function getMedicineStatus(medicine) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = new Date(`${medicine.expiryDate}T00:00:00`);

  const daysLeft = Math.ceil(
    (expiry - today) / (1000 * 60 * 60 * 24)
  );

  if (daysLeft < 0) return "Expired";

  if (daysLeft <= 30) return "Expiring Soon";

  if (
    Number(medicine.quantity) <=
    Number(medicine.lowStockLimit)
  ) {
    return "Low Stock";
  }

  return "In Stock";
}

function Dashboard() {
  const navigate = useNavigate();

  // Live data from Context
  const { medicines } = useMedicines();
  const { suppliers } = useSuppliers();
  const { transactions } = useTransactions();

  // Main statistics
  const totalMedicines = medicines.length;
  const totalSuppliers = suppliers.length;

  // Total available stock
  const totalStock = medicines.reduce(
    (total, medicine) =>
      total + Number(medicine.quantity || 0),
    0
  );

  // Medicine status calculations
  const expiredCount = medicines.filter(
    (medicine) => getMedicineStatus(medicine) === "Expired"
  ).length;

  const expiringCount = medicines.filter(
    (medicine) => getMedicineStatus(medicine) === "Expiring Soon"
  ).length;

  const lowStockCount = medicines.filter(
    (medicine) => getMedicineStatus(medicine) === "Low Stock"
  ).length;

  const inStockCount = medicines.filter(
    (medicine) => getMedicineStatus(medicine) === "In Stock"
  ).length;

  // Active alerts
  const activeAlerts =
    expiredCount + expiringCount + lowStockCount;

  // Category-wise stock
  const categoryData = Object.values(
    medicines.reduce((result, medicine) => {
      const category = medicine.category || "Other";

      if (!result[category]) {
        result[category] = {
          category,
          quantity: 0,
        };
      }

      result[category].quantity += Number(
        medicine.quantity || 0
      );

      return result;
    }, {})
  );

  // Stock status chart
  const stockStatusData = [
    { name: "In Stock", value: inStockCount },
    { name: "Low Stock", value: lowStockCount },
    { name: "Expiring Soon", value: expiringCount },
    { name: "Expired", value: expiredCount },
  ].filter((item) => item.value > 0);

  const chartColors = {
    "In Stock": "#16a085",
    "Low Stock": "#f0a43c",
    "Expiring Soon": "#e58b43",
    "Expired": "#e45c5c",
  };

  // Latest live transactions from TransactionContext
  const recentTransactions = useMemo(() => {
    return [...(transactions || [])]
      .sort(
        (a, b) =>
          new Date(b.date) - new Date(a.date)
      )
      .slice(0, 5);
  }, [transactions]);

  return (
    <div className="page-content">

      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>
            Welcome back! Here's your inventory overview.
          </p>
        </div>

        <span className="date-label">
          <TrendingUp size={16} />
          Live Inventory Overview
        </span>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">

        <StatCard
          title="Total Medicines"
          value={totalMedicines}
          description="Medicine batch records"
          icon={Pill}
          color="blue"
        />

        <StatCard
          title="Total Suppliers"
          value={totalSuppliers}
          description="Registered suppliers"
          icon={Truck}
          color="purple"
        />

        <StatCard
          title="Available Stock"
          value={totalStock.toLocaleString("en-IN")}
          description="Total units in inventory"
          icon={PackageCheck}
          color="green"
        />

        <StatCard
          title="Active Alerts"
          value={activeAlerts}
          description="Require your attention"
          icon={AlertTriangle}
          color="orange"
        />

      </div>

      {/* Alert Summary */}
      <div className="dashboard-alert-row">

        <div
          className="alert-summary-card low"
          role="button"
          tabIndex={0}
          onClick={() => navigate("/stock-status")}
          onKeyDown={(e) => {
            if (e.key === "Enter") navigate("/stock-status");
          }}
          title="View low stock medicines"
          style={{ cursor: "pointer" }}
        >
          <AlertTriangle size={20} />
          <div>
            <span>Low Stock</span>
            <h3>{lowStockCount}</h3>
          </div>
          <ArrowRight size={16} />
        </div>

        <div
          className="alert-summary-card expiring"
          role="button"
          tabIndex={0}
          onClick={() => navigate("/expiry-alerts")}
          onKeyDown={(e) => {
            if (e.key === "Enter") navigate("/expiry-alerts");
          }}
          title="View expiring medicines"
          style={{ cursor: "pointer" }}
        >
          <Clock size={20} />
          <div>
            <span>Expiring Soon</span>
            <h3>{expiringCount}</h3>
          </div>
          <ArrowRight size={16} />
        </div>

        <div
          className="alert-summary-card expired"
          role="button"
          tabIndex={0}
          onClick={() => navigate("/expiry-alerts")}
          onKeyDown={(e) => {
            if (e.key === "Enter") navigate("/expiry-alerts");
          }}
          title="View expired medicines"
          style={{ cursor: "pointer" }}
        >
          <Package size={20} />
          <div>
            <span>Expired</span>
            <h3>{expiredCount}</h3>
          </div>
          <ArrowRight size={16} />
        </div>

      </div>

      {/* Quick Navigation */}
      <div className="dashboard-quick-links">

        <button
          type="button"
          onClick={() => navigate("/expiry-alerts")}
        >
          <CalendarClock size={17} />
          View Expiry Alerts
          <ArrowRight size={15} />
        </button>

        <button
          type="button"
          onClick={() => navigate("/stock-status")}
        >
          <PackageCheck size={17} />
          View Stock Status
          <ArrowRight size={15} />
        </button>

        <button
          type="button"
          onClick={() => navigate("/stock")}
        >
          <TrendingUp size={17} />
          Manage Stock
          <ArrowRight size={15} />
        </button>

      </div>

      {/* Charts */}
      <div className="dashboard-charts">

        {/* Category-wise Stock */}
        <div className="dashboard-chart-card">

          <div className="chart-heading">
            <div>
              <h3>Category-wise Stock</h3>
              <p>Medicine quantity by category</p>
            </div>

            <PackageCheck size={20} />
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryData}
                margin={{
                  top: 15,
                  right: 10,
                  left: -15,
                  bottom: 5,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="category"
                  tick={{ fontSize: 10 }}
                  interval={0}
                  angle={-25}
                  textAnchor="end"
                  height={65}
                />

                <YAxis tick={{ fontSize: 10 }} />

                <Tooltip />

                <Bar
                  dataKey="quantity"
                  name="Stock Quantity"
                  fill="#079b89"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* Stock Status */}
        <div className="dashboard-chart-card">

          <div className="chart-heading">
            <div>
              <h3>Stock Status</h3>
              <p>Medicine batch status overview</p>
            </div>

            <Pill size={20} />
          </div>

          <div className="pie-chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stockStatusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                >
                  {stockStatusData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={chartColors[entry.name]}
                    />
                  ))}
                </Pie>

                <Tooltip />

                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  wrapperStyle={{
                    fontSize: "10px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

        </div>

      </div>

      {/* Recent Transactions */}
      <div className="recent-transactions-card">

        <div className="chart-heading">
          <div>
            <h3>Recent Transactions</h3>
            <p>Latest stock IN and OUT activities</p>
          </div>

          <button
            type="button"
            className="dashboard-view-all"
            onClick={() => navigate("/transactions")}
          >
            View All <ArrowRight size={15} />
          </button>
        </div>

        <div className="recent-table-wrapper">
          <table className="recent-table">

            <thead>
              <tr>
                <th>MEDICINE</th>
                <th>TYPE</th>
                <th>QUANTITY</th>
                <th>DATE</th>
                <th>NOTE</th>
              </tr>
            </thead>

            <tbody>
              {recentTransactions.length > 0 ? (
                recentTransactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td>
                      <strong>
                        {transaction.medicineName}
                      </strong>
                    </td>

                    <td>
                      <span
                        className={
                          transaction.type === "IN"
                            ? "transaction-badge in"
                            : "transaction-badge out"
                        }
                      >
                        {transaction.type}
                      </span>
                    </td>

                    <td>{transaction.quantity}</td>

                    <td>{transaction.date}</td>

                    <td>{transaction.note || "-"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">
                    No transactions available.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;
