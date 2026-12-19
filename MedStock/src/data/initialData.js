
const medicineTemplates = [
  { name: "Paracetamol", category: "Tablet", price: 2.5 },
  { name: "Amoxicillin", category: "Capsule", price: 8 },
  { name: "Cetirizine", category: "Tablet", price: 3 },
  { name: "Azithromycin", category: "Tablet", price: 12 },
  { name: "Metformin", category: "Tablet", price: 5 },
  { name: "Vitamin C", category: "Tablet", price: 4 },
  { name: "Vitamin D3", category: "Capsule", price: 7 },
  { name: "Omeprazole", category: "Capsule", price: 6 },
  { name: "Pantoprazole", category: "Tablet", price: 9 },
  { name: "Ibuprofen", category: "Tablet", price: 4 },
  { name: "Dolo 650", category: "Tablet", price: 3 },
  { name: "ORS", category: "Powder", price: 20 },
  { name: "Cough Syrup", category: "Syrup", price: 85 },
  { name: "Antacid Syrup", category: "Syrup", price: 65 },
  { name: "Multivitamin", category: "Tablet", price: 10 },
  { name: "Calcium Tablets", category: "Tablet", price: 8 },
  { name: "Iron Tablets", category: "Tablet", price: 6 },
  { name: "Eye Drops", category: "Drops", price: 45 },
  { name: "Nasal Drops", category: "Drops", price: 35 },
  { name: "Betadine", category: "Liquid", price: 55 },
  { name: "Insulin", category: "Injection", price: 250 },
  { name: "Diclofenac", category: "Tablet", price: 5 },
  { name: "Aspirin", category: "Tablet", price: 3 },
  { name: "Ciprofloxacin", category: "Tablet", price: 7 },
  { name: "Metronidazole", category: "Tablet", price: 4 },
  { name: "Clotrimazole", category: "Cream", price: 40 },
  { name: "Hydrocortisone", category: "Cream", price: 55 },
  { name: "Salbutamol", category: "Inhaler", price: 120 },
  { name: "Zinc Tablets", category: "Tablet", price: 5 },
  { name: "Loratadine", category: "Tablet", price: 4 },
];

const supplierNames = [
  "HealthCare Distributors",
  "MediPlus Suppliers",
  "Wellness Pharma",
  "Apollo Distributors",
  "LifeCare Medicals",
  "Global Pharma",
  "Sunrise Healthcare",
  "MedZone Distributors",
  "Prime Pharma",
  "City Medical Suppliers",
];

// Generate 120 original medicine records
const regularMedicines = medicineTemplates.flatMap(
  (medicine, medicineIndex) =>
    Array.from({ length: 4 }, (_, batchIndex) => {
      const id = medicineIndex * 4 + batchIndex + 1;

      const expiryDates = [
        "2027-06-15",
        "2027-09-20",
        "2028-01-10",
        "2028-05-25",
      ];

      return {
        id,
        name: medicine.name,
        category: medicine.category,
        batchNumber: `MED-${String(id).padStart(4, "0")}`,
        quantity: 50 + ((id * 17) % 450),
        price: medicine.price,
        expiryDate: expiryDates[batchIndex],
        supplier: supplierNames[medicineIndex % supplierNames.length],
        lowStockLimit: 100,
      };
    })
);

// Additional expiry testing records
const expiryTestRecords = [
  {
    id: 9001,
    name: "Paracetamol",
    category: "Tablet",
    batchNumber: "EXP-001",
    quantity: 25,
    price: 2.5,
    expiryDate: "2026-12-10",
    supplier: supplierNames[0],
    lowStockLimit: 100,
  },
  {
    id: 9002,
    name: "Amoxicillin",
    category: "Capsule",
    batchNumber: "EXP-002",
    quantity: 40,
    price: 8,
    expiryDate: "2026-12-15",
    supplier: supplierNames[1],
    lowStockLimit: 100,
  },
  {
    id: 9003,
    name: "Cetirizine",
    category: "Tablet",
    batchNumber: "EXP-003",
    quantity: 30,
    price: 3,
    expiryDate: "2026-12-20",
    supplier: supplierNames[2],
    lowStockLimit: 100,
  },
  {
    id: 9004,
    name: "Azithromycin",
    category: "Tablet",
    batchNumber: "EXP-004",
    quantity: 50,
    price: 12,
    expiryDate: "2026-12-25",
    supplier: supplierNames[3],
    lowStockLimit: 100,
  },
  {
    id: 9005,
    name: "Vitamin C",
    category: "Tablet",
    batchNumber: "EXP-005",
    quantity: 60,
    price: 4,
    expiryDate: "2027-01-05",
    supplier: supplierNames[4],
    lowStockLimit: 100,
  },
  {
    id: 9006,
    name: "Cough Syrup",
    category: "Syrup",
    batchNumber: "EXP-006",
    quantity: 20,
    price: 85,
    expiryDate: "2026-11-30",
    supplier: supplierNames[5],
    lowStockLimit: 100,
  },
  {
    id: 9007,
    name: "Ibuprofen",
    category: "Tablet",
    batchNumber: "EXP-007",
    quantity: 35,
    price: 4,
    expiryDate: "2026-12-28",
    supplier: supplierNames[6],
    lowStockLimit: 100,
  },
  {
    id: 9008,
    name: "Metformin",
    category: "Tablet",
    batchNumber: "EXP-008",
    quantity: 45,
    price: 5,
    expiryDate: "2026-12-12",
    supplier: supplierNames[7],
    lowStockLimit: 100,
  },
  {
    id: 9009,
    name: "Calcium Tablets",
    category: "Tablet",
    batchNumber: "EXP-009",
    quantity: 70,
    price: 8,
    expiryDate: "2027-01-10",
    supplier: supplierNames[8],
    lowStockLimit: 100,
  },
  {
    id: 9010,
    name: "Antacid Syrup",
    category: "Syrup",
    batchNumber: "EXP-010",
    quantity: 15,
    price: 65,
    expiryDate: "2026-12-05",
    supplier: supplierNames[9],
    lowStockLimit: 100,
  },
];

// Export 130 medicine records
export const initialMedicines = [
  ...regularMedicines,
  ...expiryTestRecords,
];

// Suppliers
export const initialSuppliers = supplierNames.map((name, index) => ({
  id: index + 1,
  name,
  contact: `98765432${String(index).padStart(2, "0")}`,
  email: `supplier${index + 1}@example.com`,
  address: [
    "Hyderabad, Telangana",
    "Kukatpally, Hyderabad",
    "Secunderabad, Telangana",
    "Vijayawada, Andhra Pradesh",
    "Warangal, Telangana",
  ][index % 5],
}));

// Generate 30 sample stock transactions
export const initialTransactions = Array.from(
  { length: 30 },
  (_, index) => {
    const medicine = initialMedicines[index % initialMedicines.length];
    const isStockIn = index % 2 === 0;

    return {
      id: index + 1,
      medicineId: medicine.id,
      medicineName: medicine.name,
      type: isStockIn ? "IN" : "OUT",
      quantity: 10 + ((index * 7) % 50),
      date: `2026-12-${String((index % 19) + 1).padStart(2, "0")}`,
      note: isStockIn ? "New stock received" : "Medicine issued",
    };
  }
);
