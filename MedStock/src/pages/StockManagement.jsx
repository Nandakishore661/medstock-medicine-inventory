
import { useState } from "react";

import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Package,
  Search,
} from "lucide-react";

import { useMedicines } from "../context/MedicineContext";
import { useTransactions } from "../context/TransactionContext";

function StockManagement() {
  const { medicines } = useMedicines();
  const { addTransaction } = useTransactions();

  const [type, setType] = useState("IN");
  const [medicineId, setMedicineId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [note, setNote] = useState("");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const selectedMedicine = medicines.find(
    (item) => item.id === Number(medicineId)
  );

  const filteredMedicines = medicines.filter((medicine) =>
    medicine.name.toLowerCase().includes(search.toLowerCase()) ||
    medicine.batchNumber.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (event) => {
    event.preventDefault();

    setMessage("");

    const result = addTransaction({
      medicineId,
      type,
      quantity,
      note,
    });

    setMessage(result.message);

    if (result.success) {
      setQuantity("");
      setNote("");
      setMedicineId("");
    }
  };

  const totalStock = medicines.reduce(
    (total, medicine) => total + Number(medicine.quantity || 0),
    0
  );

  return (
    <div className="page stock-management-page">

      <div className="page-header">
        <div>
          <h1>Stock Management</h1>
          <p>Manage medicine stock in and stock out operations.</p>
        </div>
      </div>

      <div className="stock-summary-grid">

        <div className="stock-summary-card">
          <div className="stock-summary-icon">
            <Package size={22} />
          </div>

          <div>
            <span>Total Medicine Records</span>
            <h2>{medicines.length}</h2>
          </div>
        </div>

        <div className="stock-summary-card">
          <div className="stock-summary-icon">
            <ArrowDownToLine size={22} />
          </div>

          <div>
            <span>Total Available Units</span>
            <h2>{totalStock.toLocaleString("en-IN")}</h2>
          </div>
        </div>

      </div>

      <div className="stock-management-grid">

        <div className="stock-form-card">

          <h2>Update Stock</h2>

          <p className="stock-form-description">
            Select a medicine and enter the stock quantity.
          </p>

          <div className="stock-type-selector">

            <button
              type="button"
              className={type === "IN" ? "active stock-in-button" : ""}
              onClick={() => {
                setType("IN");
                setMessage("");
              }}
            >
              <ArrowDownToLine size={18} />
              Stock IN
            </button>

            <button
              type="button"
              className={type === "OUT" ? "active stock-out-button" : ""}
              onClick={() => {
                setType("OUT");
                setMessage("");
              }}
            >
              <ArrowUpFromLine size={18} />
              Stock OUT
            </button>

          </div>

          <form onSubmit={handleSubmit}>

            <label>Search Medicine</label>

            <div className="stock-search-box">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search medicine name or batch..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setMedicineId("");
                }}
              />
            </div>

            <label>Select Medicine</label>

            <select
              value={medicineId}
              onChange={(event) => setMedicineId(event.target.value)}
              required
            >
              <option value="">Choose a medicine</option>

              {filteredMedicines.map((medicine) => (
                <option
                  key={medicine.id}
                  value={medicine.id}
                >
                  {medicine.name} - {medicine.batchNumber}
                </option>
              ))}
            </select>

            {selectedMedicine && (
              <div className="selected-medicine-info">
                <span>Current Available Stock</span>
                <strong>{selectedMedicine.quantity} units</strong>
              </div>
            )}

            <label>Quantity</label>

            <input
              type="number"
              min="1"
              step="1"
              placeholder="Enter quantity"
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
              required
            />

            <label>Notes</label>

            <textarea
              placeholder="Enter transaction notes (optional)"
              rows="3"
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />

            {message && (
              <div
                className={
                  message.includes("successfully")
                    ? "stock-message success"
                    : "stock-message error"
                }
              >
                {message}
              </div>
            )}

            <button type="submit" className="stock-submit-button">
              {type === "IN" ? (
                <>
                  <ArrowDownToLine size={18} />
                  Add Stock
                </>
              ) : (
                <>
                  <ArrowUpFromLine size={18} />
                  Issue Stock
                </>
              )}
            </button>

          </form>

        </div>

        <div className="stock-info-card">

          <h2>How It Works</h2>

          <div className="stock-info-item">
            <ArrowDownToLine size={22} />

            <div>
              <h3>Stock IN</h3>
              <p>
                Increase medicine quantity when new stock arrives
                from suppliers.
              </p>
            </div>
          </div>

          <div className="stock-info-item">
            <ArrowUpFromLine size={22} />

            <div>
              <h3>Stock OUT</h3>
              <p>
                Reduce medicine quantity when stock is issued
                or distributed.
              </p>
            </div>
          </div>

          <div className="stock-info-item">
            <Package size={22} />

            <div>
              <h3>Automatic Updates</h3>
              <p>
                Medicine quantities and transaction records are
                updated automatically.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default StockManagement;
