# FreshChain – Smart Perishable Inventory and Expiry Management System

FreshChain is a MERN-stack inventory management application designed to help businesses manage perishable products, monitor stock levels, track inventory batches and reduce losses caused by product expiry.

The application provides a centralized dashboard for managing products and inventory while maintaining a history of stock movements.

## Key Features

### 1. Dashboard
- Overview of total registered products.
- Total available stock across inventory batches.
- Expiry alerts for products nearing their expiry date.
- Low-stock alerts for products below their minimum stock level.

### 2. Product Management
- Add and manage products.
- Store product name, category, SKU, unit and minimum stock level.
- Maintain product descriptions.

### 3. Inventory Batch Management
- Add new inventory batches.
- Store batch number, quantity, manufacturing date and expiry date.
- Maintain supplier and purchase price information.
- Edit and delete inventory batches.
- Search batches by product name, SKU or batch number.
- Filter batches by expiry status and product category.

### 4. Expiry Tracking
- Identify expired inventory batches.
- Identify batches expiring within the next seven days.
- Display expiry information on the dashboard.

### 5. Stock Movement Tracking
- Record stock-in transactions.
- Record stock-out transactions.
- Record stock adjustments (increase or decrease).
- Automatically update batch quantities when a movement is recorded.
- Maintain stock movement history.
- Search and filter movements by type and date.

## Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- JavaScript

**Database**
- MongoDB Atlas
- Mongoose

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Postman

## Project Structure

```text
FreshChain/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── Product.js
│   │   ├── Batch.js
│   │   └── StockMovement.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   ├── batchRoutes.js
│   │   └── stockMovementRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following are installed:
- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/purvanigade/FreshChain.git
cd FreshChain
```

### 2. Backend Setup

Open a terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB Atlas connection string. Do not share or commit this file.

Start the backend:

```bash
node server.js
```

The backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal from the project root:

```bash
cd client
npm install
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## API Overview

The backend provides REST API endpoints for:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products` | Retrieve products |
| POST | `/api/products` | Add a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |
| GET | `/api/products/alerts/low-stock` | Retrieve low-stock alerts |
| GET | `/api/batches` | Retrieve inventory batches |
| POST | `/api/batches` | Add an inventory batch |
| PUT | `/api/batches/:id` | Update a batch |
| DELETE | `/api/batches/:id` | Delete a batch |
| GET | `/api/stock-movements` | Retrieve stock movement history |
| POST | `/api/stock-movements` | Record a stock movement |

## Database

FreshChain uses MongoDB Atlas to store product information, inventory batches and stock movement records.

The application uses Mongoose schemas and relationships to connect products, batches and stock movements.

## Security

- MongoDB credentials are stored in environment variables.
- The `.env` file is excluded from Git using `.gitignore`.
- Never commit database credentials or other sensitive configuration details.

## Future Enhancements

- Role-based authentication and authorization.
- Advanced inventory analytics and reporting.
- Automated expiry notifications.
- Barcode and QR code integration.
- Downloadable inventory reports.
- Improved stock forecasting.

## Author

**Purva Nigade**

FreshChain – Smart Perishable Inventory and Expiry Management System.