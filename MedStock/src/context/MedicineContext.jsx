
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { initialMedicines } from "../data/initialData";

const MedicineContext = createContext();

export function MedicineProvider({ children }) {
  const [medicines, setMedicines] = useState(() => {
    try {
      const savedMedicines = localStorage.getItem(
        "medstock_medicines"
      );

      return savedMedicines
        ? JSON.parse(savedMedicines)
        : initialMedicines;
    } catch {
      return initialMedicines;
    }
  });

  // Automatically save changes to LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "medstock_medicines",
      JSON.stringify(medicines)
    );
  }, [medicines]);

  // Add medicine
  const addMedicine = (medicine) => {
    const newMedicine = {
      ...medicine,
      id: Date.now(),
    };

    setMedicines((previous) => [
      ...previous,
      newMedicine,
    ]);
  };

  // Update medicine
  const updateMedicine = (id, updatedData) => {
    setMedicines((previous) =>
      previous.map((medicine) =>
        medicine.id === id
          ? { ...medicine, ...updatedData }
          : medicine
      )
    );
  };

  // Delete medicine
  const deleteMedicine = (id) => {
    setMedicines((previous) =>
      previous.filter((medicine) => medicine.id !== id)
    );
  };

  return (
    <MedicineContext.Provider
      value={{
        medicines,
        setMedicines,
        addMedicine,
        updateMedicine,
        deleteMedicine,
      }}
    >
      {children}
    </MedicineContext.Provider>
  );
}

export function useMedicines() {
  const context = useContext(MedicineContext);

  if (!context) {
    throw new Error(
      "useMedicines must be used inside MedicineProvider"
    );
  }

  return context;
}
