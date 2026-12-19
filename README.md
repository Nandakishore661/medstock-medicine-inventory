# MedStock – Medicine Inventory Management System

MedStock is a React-based web application designed to simplify medicine inventory management. It helps users manage medicine records, monitor stock quantities, track expiry dates, manage suppliers, and maintain stock transactions.

## Features

- **Dashboard:** Overview of medicines, suppliers, available stock, and active alerts.
- **Medicine Management:** Add, edit, delete, search, and manage medicine batches.
- **Supplier Management:** Maintain supplier contact information.
- **Stock Management:** Record Stock IN and Stock OUT transactions.
- **Expiry Alerts:** Identify expired and soon-to-expire medicine batches.
- **Stock Status:** Monitor available, low-stock, expired, and expiring-soon medicines.
- **Transaction History:** View stock movement records.
- **Reports:** View inventory summaries, charts, and export reports as CSV.
- **Settings:** Manage application preferences and export data backups.
- **LocalStorage:** Preserve application data in the browser.

## Technology Stack

- React.js
- JavaScript
- CSS3
- React Router DOM
- Recharts
- Lucide React
- Browser LocalStorage
- Vite

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/medstock-medicine-inventory.git
```

Navigate into the project:

```bash
cd medstock-medicine-inventory
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Production Build

```bash
npm run build
```

The production files will be generated inside the `dist` directory.

## Data Storage

MedStock uses browser LocalStorage to store medicine records, suppliers, transactions, and settings.

This is a frontend-only project. It does not currently use a backend server or cloud database. Data is stored locally in the browser.

## Project Structure

```text
MedStock/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   └── theme.css
├── index.html
├── package.json
└── README.md
```

## Future Improvements

- Backend API integration
- Cloud database support
- User authentication and role management
- Automated email and expiry notifications
- Advanced inventory analytics

## License

This project is developed for learning and demonstration purposes.
