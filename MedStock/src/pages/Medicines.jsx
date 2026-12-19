
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Eye,
} from "lucide-react";

import { useMedicines } from "../context/MedicineContext";

// Medicine status calculation
function getMedicineStatus(medicine) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = new Date(`${medicine.expiryDate}T00:00:00`);

  const daysLeft = Math.ceil(
    (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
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

const emptyForm = {
  name: "",
  category: "",
  batchNumber: "",
  quantity: "",
  price: "",
  expiryDate: "",
  supplier: "",
  lowStockLimit: "",
};

function Medicines() {
  const {
    medicines,
    addMedicine,
    updateMedicine,
    deleteMedicine,
  } = useMedicines();

  // Navbar search integration
  const [searchParams] = useSearchParams();

  const urlSearch = searchParams.get("search") || "";

  const [searchTerm, setSearchTerm] = useState(urlSearch);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState(null);

  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");

  // Update medicine search when Navbar URL changes
  useEffect(() => {
    setSearchTerm(urlSearch);
  }, [urlSearch]);

  // Unique categories
  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(medicines.map((medicine) => medicine.category)),
    ];
  }, [medicines]);

  // Search and category filter
  const filteredMedicines = useMemo(() => {
    return medicines.filter((medicine) => {
      const search = searchTerm.trim().toLowerCase();

      const matchesSearch =
        String(medicine.name || "").toLowerCase().includes(search) ||
        String(medicine.batchNumber || "").toLowerCase().includes(search) ||
        String(medicine.supplier || "").toLowerCase().includes(search);

      const matchesCategory =
        selectedCategory === "All" ||
        medicine.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [medicines, searchTerm, selectedCategory]);

  // Summary calculations
  const totalStock = medicines.reduce(
    (total, medicine) =>
      total + Number(medicine.quantity || 0),
    0
  );

  const lowStockCount = medicines.filter(
    (medicine) => getMedicineStatus(medicine) === "Low Stock"
  ).length;

  const expiredCount = medicines.filter(
    (medicine) => getMedicineStatus(medicine) === "Expired"
  ).length;

  // Open Add Medicine modal
  const openAddModal = () => {
    setEditingMedicine(null);
    setFormData(emptyForm);
    setError("");
    setIsModalOpen(true);
  };

  // Open Edit Medicine modal
  const openEditModal = (medicine) => {
    setEditingMedicine(medicine);

    setFormData({
      name: medicine.name || "",
      category: medicine.category || "",
      batchNumber: medicine.batchNumber || "",
      quantity: String(medicine.quantity ?? ""),
      price: String(medicine.price ?? ""),
      expiryDate: medicine.expiryDate || "",
      supplier: medicine.supplier || "",
      lowStockLimit: String(medicine.lowStockLimit ?? ""),
    });

    setError("");
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingMedicine(null);
    setFormData(emptyForm);
    setError("");
  };

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Save or update medicine
  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.category.trim() ||
      !formData.batchNumber.trim() ||
      formData.quantity === "" ||
      formData.price === "" ||
      !formData.expiryDate ||
      !formData.supplier.trim() ||
      formData.lowStockLimit === ""
    ) {
      setError("Please fill in all fields.");
      return;
    }

    const quantity = Number(formData.quantity);
    const price = Number(formData.price);
    const lowStockLimit = Number(formData.lowStockLimit);

    if (
      !Number.isFinite(quantity) ||
      !Number.isInteger(quantity) ||
      quantity < 0
    ) {
      setError("Quantity must be a valid non-negative whole number.");
      return;
    }

    if (!Number.isFinite(price) || price < 0) {
      setError("Please enter a valid price.");
      return;
    }

    if (
      !Number.isInteger(lowStockLimit) ||
      lowStockLimit < 0
    ) {
      setError("Low stock limit must be a non-negative whole number.");
      return;
    }

    // Prevent duplicate batch numbers
    const duplicateBatch = medicines.some((medicine) => {
      const sameBatch =
        String(medicine.batchNumber).trim().toLowerCase() ===
        formData.batchNumber.trim().toLowerCase();

      const isDifferentMedicine =
        !editingMedicine || medicine.id !== editingMedicine.id;

      return sameBatch && isDifferentMedicine;
    });

    if (duplicateBatch) {
      setError("This batch number already exists.");
      return;
    }

    // Allow an existing expired date when editing other fields
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedExpiry = new Date(
      `${formData.expiryDate}T00:00:00`
    );

    const expiryIsUnchanged =
      editingMedicine &&
      formData.expiryDate === editingMedicine.expiryDate;

    if (
      selectedExpiry < today &&
      !expiryIsUnchanged
    ) {
      setError("Expiry date must be today or a future date.");
      return;
    }

    const medicineData = {
      name: formData.name.trim(),
      category: formData.category.trim(),
      batchNumber: formData.batchNumber.trim(),
      quantity,
      price,
      expiryDate: formData.expiryDate,
      supplier: formData.supplier.trim(),
      lowStockLimit,
    };

    if (editingMedicine) {
      updateMedicine(editingMedicine.id, medicineData);
    } else {
      addMedicine(medicineData);
    }

    closeModal();
  };

  // Delete medicine
  const handleDelete = (medicine) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${medicine.name} (Batch: ${medicine.batchNumber})?`
    );

    if (confirmDelete) {
      deleteMedicine(medicine.id);
    }
  };

  // View medicine details
  const handleView = (medicine) => {
    window.alert(
      `Medicine: ${medicine.name}\n` +
      `Category: ${medicine.category}\n` +
      `Batch: ${medicine.batchNumber}\n` +
      `Quantity: ${medicine.quantity}\n` +
      `Price: ₹${medicine.price}\n` +
      `Expiry: ${medicine.expiryDate}\n` +
      `Supplier: ${medicine.supplier}`
    );
  };

  return (
    <div className="page-content">

      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <h1>Medicine Management</h1>
          <p>Manage, update and monitor your medicine inventory.</p>
        </div>

        <button
          className="add-medicine-btn"
          onClick={openAddModal}
        >
          <Plus size={18} />
          Add Medicine
        </button>
      </div>

      {/* Summary Cards */}
      <div className="medicine-summary-grid">

        <div className="medicine-summary-card">
          <span>Total Medicines</span>
          <h2>{medicines.length}</h2>
        </div>

        <div className="medicine-summary-card">
          <span>Total Available Units</span>
          <h2>{totalStock.toLocaleString("en-IN")}</h2>
        </div>

        <div className="medicine-summary-card">
          <span>Low Stock</span>
          <h2>{lowStockCount}</h2>
        </div>

        <div className="medicine-summary-card">
          <span>Expired</span>
          <h2>{expiredCount}</h2>
        </div>

      </div>

      {/* Search and Filters */}
      <div className="medicine-toolbar">

        <div className="medicine-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search medicine, batch or supplier..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          {searchTerm && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setSearchTerm("")}
              aria-label="Clear medicine search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="medicine-filter">
          <select
            value={selectedCategory}
            onChange={(event) =>
              setSelectedCategory(event.target.value)
            }
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "All" ? "All Categories" : category}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Medicine Table */}
      <div className="medicine-table-card">

        <div className="medicine-table-heading">
          <div>
            <h3>Medicine Records</h3>
            <p>
              Showing {filteredMedicines.length} of {medicines.length} records
            </p>
          </div>
        </div>

        <div className="medicine-table-wrapper">

          <table className="medicine-table">

            <thead>
              <tr>
                <th>MEDICINE</th>
                <th>CATEGORY</th>
                <th>BATCH NO.</th>
                <th>QUANTITY</th>
                <th>PRICE</th>
                <th>EXPIRY DATE</th>
                <th>SUPPLIER</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>

              {filteredMedicines.length > 0 ? (
                filteredMedicines.map((medicine) => {
                  const status = getMedicineStatus(medicine);

                  return (
                    <tr key={medicine.id}>

                      <td>
                        <strong>{medicine.name}</strong>
                      </td>

                      <td>{medicine.category}</td>

                      <td>{medicine.batchNumber}</td>

                      <td>{medicine.quantity}</td>

                      <td>
                        ₹{Number(medicine.price).toLocaleString("en-IN")}
                      </td>

                      <td>{medicine.expiryDate}</td>

                      <td>{medicine.supplier}</td>

                      <td>
                        <span
                          className={`stock-status-badge ${
                            status === "In Stock"
                              ? "in-stock"
                              : status === "Low Stock"
                              ? "low-stock"
                              : status === "Expired"
                              ? "expired"
                              : "expiring"
                          }`}
                        >
                          {status}
                        </span>
                      </td>

                      <td>
                        <div className="medicine-action-buttons">

                          <button
                            type="button"
                            className="view-action-btn"
                            title="View medicine"
                            onClick={() => handleView(medicine)}
                          >
                            <Eye size={16} />
                          </button>

                          <button
                            type="button"
                            className="edit-action-btn"
                            title="Edit medicine"
                            onClick={() => openEditModal(medicine)}
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            className="delete-action-btn"
                            title="Delete medicine"
                            onClick={() => handleDelete(medicine)}
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>
                      </td>

                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="9" className="empty-medicine-message">
                    No medicines found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>
      </div>

      {/* Add / Edit Medicine Modal */}
      {isModalOpen && (
        <div
          className="medicine-modal-overlay"
          onClick={closeModal}
        >
          <div
            className="medicine-modal"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="modal-heading">
              <div>
                <h2>
                  {editingMedicine ? "Edit Medicine" : "Add New Medicine"}
                </h2>

                <p>
                  {editingMedicine
                    ? "Update the medicine information."
                    : "Enter the details to add a medicine batch."}
                </p>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={closeModal}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="medicine-form-grid">

                <div>
                  <label>Medicine Name</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter medicine name"
                  />
                </div>

                <div>
                  <label>Category</label>
                  <input
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="Enter category"
                  />
                </div>

                <div>
                  <label>Batch Number</label>
                  <input
                    name="batchNumber"
                    value={formData.batchNumber}
                    onChange={handleChange}
                    placeholder="Enter batch number"
                  />
                </div>

                <div>
                  <label>Quantity</label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="Enter quantity"
                  />
                </div>

                <div>
                  <label>Price (₹)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Enter price"
                  />
                </div>

                <div>
                  <label>Expiry Date</label>
                  <input
                    type="date"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label>Supplier</label>
                  <input
                    name="supplier"
                    value={formData.supplier}
                    onChange={handleChange}
                    placeholder="Enter supplier name"
                  />
                </div>

                <div>
                  <label>Low Stock Limit</label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    name="lowStockLimit"
                    value={formData.lowStockLimit}
                    onChange={handleChange}
                    placeholder="Enter minimum stock"
                  />
                </div>

              </div>

              {error && (
                <p className="medicine-form-error">
                  {error}
                </p>
              )}

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-medicine-btn"
                >
                  {editingMedicine ? "Update Medicine" : "Save Medicine"}
                </button>

              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default Medicines;
