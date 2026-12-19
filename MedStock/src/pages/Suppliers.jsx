
import { useMemo, useState } from "react";

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Truck,
  Users,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import { useSuppliers } from "../context/SupplierContext";

const emptyForm = {
  name: "",
  contact: "",
  email: "",
  address: "",
};

function Suppliers() {
  const {
    suppliers,
    addSupplier,
    updateSupplier,
    deleteSupplier,
  } = useSuppliers();

  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");

  // Search suppliers
  const filteredSuppliers = useMemo(() => {
    const search = searchTerm.toLowerCase();

    return suppliers.filter((supplier) =>
      [
        supplier.name,
        supplier.contact,
        supplier.email,
        supplier.address,
      ].some((value) =>
        String(value || "").toLowerCase().includes(search)
      )
    );
  }, [suppliers, searchTerm]);

  // Open Add Supplier modal
  const openAddModal = () => {
    setEditingSupplier(null);
    setFormData(emptyForm);
    setError("");
    setIsModalOpen(true);
  };

  // Open Edit Supplier modal
  const openEditModal = (supplier) => {
    setEditingSupplier(supplier);

    setFormData({
      name: supplier.name || "",
      contact: supplier.contact || "",
      email: supplier.email || "",
      address: supplier.address || "",
    });

    setError("");
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingSupplier(null);
    setFormData(emptyForm);
    setError("");
  };

  // Input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Add or update supplier
  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.contact.trim() ||
      !formData.email.trim() ||
      !formData.address.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const phoneDigits = formData.contact.replace(/\D/g, "");

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setError("Enter a valid contact number.");
      return;
    }

    const duplicateEmail = suppliers.some((supplier) => {
      const sameEmail =
        supplier.email.toLowerCase() ===
        formData.email.trim().toLowerCase();

      const isDifferentSupplier =
        !editingSupplier || supplier.id !== editingSupplier.id;

      return sameEmail && isDifferentSupplier;
    });

    if (duplicateEmail) {
      setError("This email address already exists.");
      return;
    }

    const supplierData = {
      name: formData.name.trim(),
      contact: formData.contact.trim(),
      email: formData.email.trim(),
      address: formData.address.trim(),
    };

    if (editingSupplier) {
      updateSupplier(editingSupplier.id, supplierData);
    } else {
      addSupplier(supplierData);
    }

    closeModal();
  };

  // Delete supplier
  const handleDelete = (supplier) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${supplier.name}?`
    );

    if (confirmed) {
      deleteSupplier(supplier.id);
    }
  };

  return (
    <div className="page-content">

      {/* Page Heading */}

      <div className="page-heading">
        <div>
          <h1>Supplier Management</h1>
          <p>Manage your medicine suppliers and contact details.</p>
        </div>

        <button
          className="add-medicine-btn"
          onClick={openAddModal}
        >
          <Plus size={18} />
          Add Supplier
        </button>
      </div>

      {/* Supplier Statistics */}

      <div className="medicine-summary-grid">

        <div className="medicine-summary-card">
          <div className="supplier-stat-icon">
            <Truck size={20} />
          </div>
          <span>Total Suppliers</span>
          <h2>{suppliers.length}</h2>
        </div>

        <div className="medicine-summary-card">
          <div className="supplier-stat-icon">
            <Users size={20} />
          </div>
          <span>Displayed Suppliers</span>
          <h2>{filteredSuppliers.length}</h2>
        </div>

      </div>

      {/* Search */}

      <div className="medicine-toolbar">
        <div className="medicine-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search by supplier name, phone or email..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
          />
        </div>
      </div>

      {/* Supplier Records */}

      <div className="medicine-table-card">

        <div className="medicine-table-heading">
          <div>
            <h3>Supplier Records</h3>
            <p>
              Showing {filteredSuppliers.length} of {suppliers.length} suppliers
            </p>
          </div>
        </div>

        <div className="medicine-table-wrapper">

          <table className="medicine-table supplier-table">

            <thead>
              <tr>
                <th>SUPPLIER NAME</th>
                <th>CONTACT NUMBER</th>
                <th>EMAIL ADDRESS</th>
                <th>ADDRESS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>

              {filteredSuppliers.length > 0 ? (
                filteredSuppliers.map((supplier) => (

                  <tr key={supplier.id}>

                    <td>
                      <div className="supplier-name-cell">
                        <div className="supplier-avatar">
                          {supplier.name.charAt(0).toUpperCase()}
                        </div>

                        <strong>{supplier.name}</strong>
                      </div>
                    </td>

                    <td>
                      <span className="supplier-info-cell">
                        <Phone size={14} />
                        {supplier.contact}
                      </span>
                    </td>

                    <td>
                      <span className="supplier-info-cell">
                        <Mail size={14} />
                        {supplier.email}
                      </span>
                    </td>

                    <td>
                      <span className="supplier-info-cell">
                        <MapPin size={14} />
                        {supplier.address}
                      </span>
                    </td>

                    <td>
                      <div className="medicine-action-buttons">

                        <button
                          type="button"
                          className="edit-action-btn"
                          title="Edit supplier"
                          onClick={() => openEditModal(supplier)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          className="delete-action-btn"
                          title="Delete supplier"
                          onClick={() => handleDelete(supplier)}
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>
                    </td>

                  </tr>

                ))
              ) : (
                <tr>
                  <td colSpan="5" className="empty-medicine-message">
                    No suppliers found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>
      </div>

      {/* Add / Edit Supplier Modal */}

      {isModalOpen && (
        <div
          className="medicine-modal-overlay"
          onClick={closeModal}
        >
          <div
            className="medicine-modal supplier-modal"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="modal-heading">
              <div>
                <h2>
                  {editingSupplier ? "Edit Supplier" : "Add New Supplier"}
                </h2>

                <p>
                  Enter the supplier's contact information.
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
                  <label>Supplier Name</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter supplier name"
                  />
                </div>

                <div>
                  <label>Contact Number</label>
                  <input
                    type="tel"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    placeholder="Enter contact number"
                  />
                </div>

                <div>
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                  />
                </div>

                <div>
                  <label>Address</label>
                  <input
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter supplier address"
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
                  {editingSupplier ? "Update Supplier" : "Save Supplier"}
                </button>

              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default Suppliers;
