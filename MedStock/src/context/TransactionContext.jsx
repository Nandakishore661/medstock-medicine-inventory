
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { initialTransactions } from "../data/initialData";

import { useMedicines } from "./MedicineContext";

const TransactionContext = createContext();

export function TransactionProvider({ children }) {
  const { medicines, updateMedicine } = useMedicines();

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("medstock_transactions");

    return saved ? JSON.parse(saved) : initialTransactions;
  });

  useEffect(() => {
    localStorage.setItem(
      "medstock_transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const addTransaction = ({
    medicineId,
    type,
    quantity,
    note,
  }) => {
    const medicine = medicines.find(
      (item) => item.id === Number(medicineId)
    );

    if (!medicine) {
      return { success: false, message: "Medicine not found." };
    }

    const amount = Number(quantity);

    if (!Number.isInteger(amount) || amount <= 0) {
      return {
        success: false,
        message: "Enter a valid quantity.",
      };
    }

    if (type === "OUT" && amount > Number(medicine.quantity)) {
      return {
        success: false,
        message: "Insufficient stock available.",
      };
    }

    const updatedQuantity =
      type === "IN"
        ? Number(medicine.quantity) + amount
        : Number(medicine.quantity) - amount;

    updateMedicine(medicine.id, {
      quantity: updatedQuantity,
    });

    const newTransaction = {
      id: Date.now(),
      medicineId: medicine.id,
      medicineName: medicine.name,
      type,
      quantity: amount,
      date: new Date().toISOString().slice(0, 10),
      note: note.trim() || (type === "IN" ? "Stock added" : "Stock issued"),
    };

    setTransactions((previous) => [
      newTransaction,
      ...previous,
    ]);

    return {
      success: true,
      message: `Stock ${type === "IN" ? "added" : "issued"} successfully.`,
    };
  };

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        addTransaction,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const context = useContext(TransactionContext);

  if (!context) {
    throw new Error(
      "useTransactions must be used inside TransactionProvider"
    );
  }

  return context;
}
