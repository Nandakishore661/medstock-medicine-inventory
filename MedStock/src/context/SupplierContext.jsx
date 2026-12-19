
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { initialSuppliers } from "../data/initialData";

const SupplierContext = createContext();

export function SupplierProvider({ children }) {
  const [suppliers, setSuppliers] = useState(() => {
    try {
      const savedSuppliers = localStorage.getItem(
        "medstock_suppliers"
      );

      return savedSuppliers
        ? JSON.parse(savedSuppliers)
        : initialSuppliers;
    } catch {
      return initialSuppliers;
    }
  });

  // Save supplier changes automatically
  useEffect(() => {
    localStorage.setItem(
      "medstock_suppliers",
      JSON.stringify(suppliers)
    );
  }, [suppliers]);

  // Add supplier
  const addSupplier = (supplier) => {
    const newSupplier = {
      ...supplier,
      id: Date.now(),
    };

    setSuppliers((previous) => [
      ...previous,
      newSupplier,
    ]);
  };

  // Update supplier
  const updateSupplier = (id, updatedData) => {
    setSuppliers((previous) =>
      previous.map((supplier) =>
        supplier.id === id
          ? { ...supplier, ...updatedData }
          : supplier
      )
    );
  };

  // Delete supplier
  const deleteSupplier = (id) => {
    setSuppliers((previous) =>
      previous.filter((supplier) => supplier.id !== id)
    );
  };

  return (
    <SupplierContext.Provider
      value={{
        suppliers,
        addSupplier,
        updateSupplier,
        deleteSupplier,
      }}
    >
      {children}
    </SupplierContext.Provider>
  );
}

export function useSuppliers() {
  const context = useContext(SupplierContext);

  if (!context) {
    throw new Error(
      "useSuppliers must be used inside SupplierProvider"
    );
  }

  return context;
}
