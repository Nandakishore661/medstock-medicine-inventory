
import { useMemo, useState } from "react";

import {
  PackageCheck,
  AlertTriangle,
  Clock,
  Package,
  Search,
} from "lucide-react";

import { useMedicines } from "../context/MedicineContext";

function StockStatus() {
  const { medicines } = useMedicines();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getStatus = (medicine) => {
    const expiry = new Date(`${medicine.expiryDate}T00:00:00`);

    const daysLeft = Math.ceil(
      (expiry.getTime() - today.getTime()) /
      (1000 * 60 * 60 * 24)
    );

    if (daysLeft < 0) return "Expired";

    if (daysLeft <= 30) return "Expiring Soon";

    if (Number(medicine.quantity) <= Number(medicine.lowStockLimit)) {
      return "Low Stock";
    }

    return "In Stock";
  };

  const records = useMemo(() => {
    return medicines.map((medicine) => ({
      ...medicine,
      status: getStatus(medicine),
    }));
  }, [medicines]);

  const statusCounts = {
    "In Stock": records.filter((item) => item.status === "In Stock").length,
    "Low Stock": records.filter((item) => item.status === "Low Stock").length,
    "Expiring Soon": records.filter((item) => item.status === "Expiring Soon").length,
    Expired: records.filter((item) => item.status === "Expired").length,
  };

  const filteredRecords = records.filter((medicine) => {
    const matchesSearch =
      medicine.name.toLowerCase().includes(search.toLowerCase()) ||
      medicine.batchNumber.toLowerCase().includes(search.toLowerCase()) ||
      medicine.supplier.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || medicine.status === filter;

    return matchesSearch && matchesFilter;
  });

  const getStatusClass = (status) => {
    switch (status) {
      case "In Stock":
        return "available-status";

      case "Low Stock":
        return "low-status";

      case "Expiring Soon":
        return "expiring-status";

      case "Expired":
        return "expired-stock-status";

      default:
        return "";
    }
  };

  return (
    <div className="page stock-status-page">

      <div className="page-header">
        <div>
          <h1>Stock Status</h1>
          <p>Monitor medicine availability and stock conditions.</p>
        </div>
      </div>

      {/* SUMMARY CARDS */}

      <div className="status-summary-grid">

        <div className="status-summary-card">
          <div className="status-summary-icon available-icon">
            <PackageCheck size={22} />
          </div>
          <div>
            <span>In Stock</span>
            <h2>{statusCounts["In Stock"]}</h2>
          </div>
        </div>

        <div className="status-summary-card">
          <div className="status-summary-icon low-icon">
            <AlertTriangle size={22} />
          </div>
          <div>
            <span>Low Stock</span>
            <h2>{statusCounts["Low Stock"]}</h2>
          </div>
        </div>

        <div className="status-summary-card">
          <div className="status-summary-icon expiring-icon">
            <Clock size={22} />
          </div>
          <div>
            <span>Expiring Soon</span>
            <h2>{statusCounts["Expiring Soon"]}</h2>
          </div>
        </div>

        <div className="status-summary-card">
          <div className="status-summary-icon expired-icon">
            <Package size={22} />
          </div>
          <div>
            <span>Expired</span>
            <h2>{statusCounts.Expired}</h2>
          </div>
        </div>

      </div>

      {/* MEDICINE TABLE */}

      <div className="status-table-card">

        <div className="status-table-heading">
          <div>
            <h2>Medicine Stock Records</h2>
            <p>View and filter the status of all medicine batches.</p>
          </div>

          <span className="status-record-count">
            {filteredRecords.length} Records
          </span>
        </div>

        <div className="status-filter-row">

          <div className="status-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search medicine or batch..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All Status</option>
            <option value="In Stock">In Stock</option>
            <option value="Low Stock">Low Stock</option>
            <option value="Expiring Soon">Expiring Soon</option>
            <option value="Expired">Expired</option>
          </select>

        </div>

        <div className="status-table-wrapper">

          <table className="status-table">

            <thead>
              <tr>
                <th>Medicine Name</th>
                <th>Batch Number</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Low Stock Limit</th>
                <th>Expiry Date</th>
                <th>Stock Status</th>
              </tr>
            </thead>

            <tbody>

              {filteredRecords.length > 0 ? (
                filteredRecords.map((medicine) => (
                  <tr key={medicine.id}>

                    <td className="status-medicine-name">
                      {medicine.name}
                    </td>

                    <td>{medicine.batchNumber}</td>

                    <td>{medicine.category}</td>

                    <td>
                      <strong>{medicine.quantity}</strong>
                    </td>

                    <td>{medicine.lowStockLimit}</td>

                    <td>
                      {new Date(
                        `${medicine.expiryDate}T00:00:00`
                      ).toLocaleDateString("en-IN")}
                    </td>

                    <td>
                      <span className={`stock-status-label ${getStatusClass(medicine.status)}`}>
                        {medicine.status}
                      </span>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">
                    <div className="status-empty">
                      <Package size={34} />
                      <h3>No medicines found</h3>
                      <p>Try changing your search or status filter.</p>
                    </div>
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

export default StockStatus;
