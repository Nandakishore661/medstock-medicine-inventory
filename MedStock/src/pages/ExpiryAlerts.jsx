
import { useMemo, useState } from "react";

import {
  AlertTriangle,
  CalendarDays,
  Search,
  Clock,
  Package,
} from "lucide-react";

import { useMedicines } from "../context/MedicineContext";

function ExpiryAlerts() {
  const { medicines } = useMedicines();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // Get today's date without timezone problems
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getExpiryDetails = (expiryDate) => {
    const expiry = new Date(`${expiryDate}T00:00:00`);

    const difference = expiry.getTime() - today.getTime();

    const days = Math.ceil(
      difference / (1000 * 60 * 60 * 24)
    );

    if (days < 0) {
      return {
        status: "Expired",
        days,
      };
    }

    if (days <= 30) {
      return {
        status: "Expiring Soon",
        days,
      };
    }

    return {
      status: "Safe",
      days,
    };
  };

  const expiryRecords = useMemo(() => {
    return medicines
      .map((medicine) => ({
        ...medicine,
        expiryDetails: getExpiryDetails(medicine.expiryDate),
      }))
      .filter(
        (medicine) =>
          medicine.expiryDetails.status !== "Safe"
      );
  }, [medicines]);

  const expiredCount = expiryRecords.filter(
    (medicine) => medicine.expiryDetails.status === "Expired"
  ).length;

  const expiringCount = expiryRecords.filter(
    (medicine) =>
      medicine.expiryDetails.status === "Expiring Soon"
  ).length;

  const filteredRecords = expiryRecords.filter((medicine) => {
    const matchesSearch =
      medicine.name.toLowerCase().includes(search.toLowerCase()) ||
      medicine.batchNumber.toLowerCase().includes(search.toLowerCase()) ||
      medicine.supplier.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      medicine.expiryDetails.status === filter;

    return matchesSearch && matchesFilter;
  });

  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  return (
    <div className="page expiry-page">

      {/* PAGE HEADER */}

      <div className="page-header">
        <div>
          <h1>Expiry Alerts</h1>
          <p>
            Monitor expired medicines and upcoming expiry dates.
          </p>
        </div>
      </div>

      {/* SUMMARY CARDS */}

      <div className="expiry-summary-grid">

        <div className="expiry-summary-card">
          <div className="expiry-icon expired-icon">
            <AlertTriangle size={22} />
          </div>

          <div>
            <span>Expired Medicines</span>
            <h2>{expiredCount}</h2>
          </div>
        </div>

        <div className="expiry-summary-card">
          <div className="expiry-icon upcoming-icon">
            <Clock size={22} />
          </div>

          <div>
            <span>Expiring Within 30 Days</span>
            <h2>{expiringCount}</h2>
          </div>
        </div>

        <div className="expiry-summary-card">
          <div className="expiry-icon total-expiry-icon">
            <Package size={22} />
          </div>

          <div>
            <span>Total Active Alerts</span>
            <h2>{expiryRecords.length}</h2>
          </div>
        </div>

      </div>

      {/* ALERT TABLE */}

      <div className="expiry-table-card">

        <div className="expiry-table-heading">
          <div>
            <h2>Medicine Expiry Records</h2>
            <p>
              Review medicines that require attention.
            </p>
          </div>

          <span className="expiry-record-count">
            {filteredRecords.length} Records
          </span>
        </div>

        {/* SEARCH AND FILTER */}

        <div className="expiry-filters">

          <div className="expiry-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search medicine, batch or supplier..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All Alerts</option>
            <option value="Expired">Expired</option>
            <option value="Expiring Soon">Expiring Soon</option>
          </select>

        </div>

        {/* TABLE */}

        <div className="expiry-table-wrapper">

          <table className="expiry-table">

            <thead>
              <tr>
                <th>Medicine Name</th>
                <th>Batch Number</th>
                <th>Supplier</th>
                <th>Quantity</th>
                <th>Expiry Date</th>
                <th>Remaining Days</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {filteredRecords.length > 0 ? (
                filteredRecords.map((medicine) => {

                  const { status, days } = medicine.expiryDetails;

                  return (
                    <tr key={medicine.id}>

                      <td className="expiry-medicine-name">
                        {medicine.name}
                      </td>

                      <td>{medicine.batchNumber}</td>

                      <td>{medicine.supplier}</td>

                      <td>{medicine.quantity}</td>

                      <td>
                        <div className="expiry-date-cell">
                          <CalendarDays size={15} />
                          {formatDate(medicine.expiryDate)}
                        </div>
                      </td>

                      <td>
                        {status === "Expired" ? (
                          <span className="expiry-days expired-days">
                            Expired {Math.abs(days)} days ago
                          </span>
                        ) : (
                          <span className="expiry-days upcoming-days">
                            {days} days left
                          </span>
                        )}
                      </td>

                      <td>
                        <span
                          className={
                            status === "Expired"
                              ? "expiry-status expired-status"
                              : "expiry-status upcoming-status"
                          }
                        >
                          {status}
                        </span>
                      </td>

                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7">
                    <div className="expiry-empty-state">
                      <Package size={35} />

                      <h3>No expiry alerts found</h3>

                      <p>
                        No medicines match your current search or filter.
                      </p>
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

export default ExpiryAlerts;
