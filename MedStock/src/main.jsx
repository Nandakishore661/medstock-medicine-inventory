
import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import { MedicineProvider } from "./context/MedicineContext";
import { SupplierProvider } from "./context/SupplierContext";
import { TransactionProvider } from "./context/TransactionContext";

import "./index.css";
import "./theme.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MedicineProvider>
      <SupplierProvider>
        <TransactionProvider>
          <App />
        </TransactionProvider>
      </SupplierProvider>
    </MedicineProvider>
  </React.StrictMode>
);
