
import { useMemo } from "react";
import {
  Package,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Download,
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

import { useMedicines } from "../context/MedicineContext";
import { useSuppliers } from "../context/SupplierContext";
import { useTransactions } from "../context/TransactionContext";

function Reports() {
  const { medicines } = useMedicines();
  const { suppliers } = useSuppliers();
  const { transactions } = useTransactions();

  const totalStock = medicines.reduce(
    (total, medicine) => total + Number(medicine.quantity || 0),
    0
  );

  const totalStockValue = medicines.reduce(
    (total, medicine) =>
      total +
      Number(medicine.quantity || 0) * Number(medicine.price || 0),
    0
  );

  const stockIn = transactions
    .filter((item) => item.type === "IN")
    .reduce((total, item) => total + Number(item.quantity || 0), 0);

  const stockOut = transactions
    .filter((item) => item.type === "OUT")
    .reduce((total, item) => total + Number(item.quantity || 0), 0);

  const expiryCounts = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let expired = 0;
    let expiringSoon = 0;

    medicines.forEach((medicine) => {
      const expiry = new Date(`${medicine.expiryDate}T00:00:00`);
      const days = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

      if (days < 0) {
        expired++;
      } else if (days <= 30) {
        expiringSoon++;
      }
    });

    return { expired, expiringSoon };
  }, [medicines]);

  const categoryData = useMemo(() => {
    const categories = {};

    medicines.forEach((medicine) => {
      const category = medicine.category || "Other";

      categories[category] =
        (categories[category] || 0) + Number(medicine.quantity || 0);
    });

    return Object.entries(categories).map(([name, quantity]) => ({
      name,
      quantity,
    }));
  }, [medicines]);

  const transactionData = [
    { name: "Stock IN", quantity: stockIn },
    { name: "Stock OUT", quantity: stockOut },
  ];

  const supplierData = useMemo(() => {
    const data = {};

    medicines.forEach((medicine) => {
      const supplier = medicine.supplier || "Unknown";

      data[supplier] =
        (data[supplier] || 0) + Number(medicine.quantity || 0);
    });

    return Object.entries(data)
      .map(([name, quantity]) => ({ name, quantity }))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 8);
  }, [medicines]);

  const downloadCSV = () => {
    const headers = [
      "Medicine Name",
      "Category",
      "Batch Number",
      "Quantity",
      "Price",
      "Expiry Date",
      "Supplier",
    ];

    const rows = medicines.map((medicine) => [
      medicine.name,
      medicine.category,
      medicine.batchNumber,
      medicine.quantity,
      medicine.price,
      medicine.expiryDate,
      medicine.supplier,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "medstock-medicine-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="reports-page">
      <div className="page-header reports-header">
        <div>
          <h1>Reports & Analytics</h1>
          <p>Monitor medicine inventory and stock movement reports.</p>
        </div>

        <button className="report-export-button" onClick={downloadCSV}>
          <Download size={17} />
          Export CSV
        </button>
      </div>

      <div className="reports-stats">
        <div className="report-stat-card">
          <div className="report-icon blue"><Package /></div>
          <div>
            <p>Total Medicine Records</p>
            <h2>{medicines.length}</h2>
          </div>
        </div>

        <div className="report-stat-card">
          <div className="report-icon purple"><TrendingUp /></div>
          <div>
            <p>Total Available Stock</p>
            <h2>{totalStock.toLocaleString("en-IN")}</h2>
          </div>
        </div>

        <div className="report-stat-card">
          <div className="report-icon green"><TrendingUp /></div>
          <div>
            <p>Total Stock IN</p>
            <h2>{stockIn.toLocaleString("en-IN")}</h2>
          </div>
        </div>

        <div className="report-stat-card">
          <div className="report-icon orange"><TrendingDown /></div>
          <div>
            <p>Total Stock OUT</p>
            <h2>{stockOut.toLocaleString("en-IN")}</h2>
          </div>
        </div>
      </div>

      <div className="report-value-card">
        <div>
          <p>Estimated Inventory Value</p>
          <h2>₹{totalStockValue.toLocaleString("en-IN", {
            maximumFractionDigits: 2,
          })}</h2>
          <span>Based on current quantity × medicine price</span>
        </div>
        <Package size={34} />
      </div>

      <div className="reports-chart-grid">
        <div className="report-chart-card">
          <div className="report-card-heading">
            <h3>Category-wise Stock</h3>
            <p>Available quantity by medicine category</p>
          </div>

          <div className="report-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="quantity"
                  fill="#3977d5"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="report-chart-card">
          <div className="report-card-heading">
            <h3>Stock Movement</h3>
            <p>Total stock IN compared with stock OUT</p>
          </div>

          <div className="report-chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={transactionData}
                  dataKey="quantity"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  label
                >
                  <Cell fill="#16a365" />
                  <Cell fill="#e58a2b" />
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="reports-bottom-grid">
        <div className="report-table-card">
          <div className="report-card-heading">
            <h3>Supplier-wise Stock</h3>
            <p>Stock quantity grouped by supplier</p>
          </div>

          <div className="report-table-wrapper">
            <table className="report-table">
              <thead>
                <tr>
                  <th>Supplier</th>
                  <th>Quantity</th>
                </tr>
              </thead>
              <tbody>
                {supplierData.length > 0 ? (
                  supplierData.map((supplier) => (
                    <tr key={supplier.name}>
                      <td>{supplier.name}</td>
                      <td>{supplier.quantity.toLocaleString("en-IN")}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="2">No supplier data available.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="report-alert-card">
          <div className="report-card-heading">
            <h3>Expiry Report</h3>
            <p>Medicine records requiring attention</p>
          </div>

          <div className="report-alert-row">
            <div>
              <AlertTriangle size={19} />
              <span>Expired Medicines</span>
            </div>
            <strong>{expiryCounts.expired}</strong>
          </div>

          <div className="report-alert-row">
            <div>
              <AlertTriangle size={19} />
              <span>Expiring Within 30 Days</span>
            </div>
            <strong>{expiryCounts.expiringSoon}</strong>
          </div>

          <div className="report-alert-row">
            <div>
              <Package size={19} />
              <span>Total Suppliers</span>
            </div>
            <strong>{suppliers.length}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;
