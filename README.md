# FreshChain – Smart Perishable Inventory and Expiry Management System

FreshChain is a MERN-stack inventory management application designed to help businesses manage perishable products, monitor stock levels, track inventory batches and reduce losses caused by product expiry.

The application provides a centralized dashboard for managing products and inventory while maintaining a history of stock movements.

## Key Features

### 1. Dashboard
- Overview of total registered products.
- Total available stock across inventory batches.
- Expiry alerts for products nearing their expiry date.
- Low-stock alerts for products below their minimum stock level.
- Recent inventory overview.

### 2. Product Management
- Add, view, edit and delete products.
- Store product name, category, SKU, unit and minimum stock level.
- Maintain product descriptions.
- Search and filter products.
- Prevent duplicate SKUs.

### 3. Inventory Batch Management
- Add, edit and delete inventory batches.
- Store batch number, quantity, manufacturing date and expiry date.
- Maintain supplier and purchase price information.
- Search batches by product name, SKU or batch number.
- Filter batches by expiry status and product category.
- Validate manufacturing and expiry dates.

### 4. Expiry Tracking
- Identify expired inventory batches.
- Identify batches expiring within the next seven days.
- Display expiry information on the dashboard.
- Categorize batches as Fresh, Expiring Soon or Expired.

### 5. Stock Movement Tracking
- Record stock-in transactions.
- Record stock-out transactions.
- Record stock adjustments (increase or decrease).
- Automatically update batch quantities when a movement is recorded.
- Maintain stock movement history.
- Search and filter movements by type and date.
- Prevent stock-out quantities from exceeding available stock.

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
- Code0 VS Code Extension
- Git and GitHub
- Postman

## Application Architecture

FreshChain follows a client-server architecture:

1. **Frontend:** React provides the user interface and uses Axios to communicate with the backend.
2. **Backend:** Express.js handles API requests, business logic and input validation.
3. **Database:** MongoDB stores product information, inventory batches and stock movement records using Mongoose models.

The frontend communicates with the backend through REST APIs. The backend validates requests and performs database operations.

## Project Structure

```text
FreshChain/
├── client/
│   ├── public/
│   └── src/
│       ├── services/
│       │   └── api.js
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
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
├── screenshots/
│   ├── dashboard.png
│   ├── products.png
│   ├── inventory_batches.png
│   ├── expiry_tracking.png
│   └── stock_movement.png
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/purvanigade/FreshChain.git
cd FreshChain
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB Atlas connection string. Never commit database credentials.

Start the backend:

```bash
node server.js
```

Backend URL: `http://localhost:5000`

### 3. Frontend Setup

Open another terminal from the project root:

```bash
cd client
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Overview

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

## Screenshots

### 1. Dashboard
![FreshChain Dashboard](screenshots/dashboard.png)

### 2. Product Management
![Product Management](screenshots/products.png)

### 3. Inventory Batch Management
![Inventory Batch Management](screenshots/inventory_batches.png)

### 4. Expiry Tracking
![Expiry Tracking](screenshots/expiry_tracking.png)

### 5. Stock Movement
![Stock Movement](screenshots/stock_movement.png)

## Database

FreshChain uses MongoDB Atlas to store product information, inventory batches and stock movement records.

The application uses Mongoose schemas and relationships to connect products, batches and stock movements.

## Security

- MongoDB credentials are stored in environment variables.
- The `.env` file is excluded from Git using `.gitignore`.
- Database credentials and other sensitive configuration details should never be committed to GitHub.

## Testing and Validation

The following workflows were manually tested:

- Duplicate SKU creation is rejected with a clear error message.
- Valid stock-in and stock-out transactions update batch quantities.
- Stock-out quantities greater than available stock are rejected.
- Stock adjustments that would make stock negative are rejected.
- Manufacturing date is optional.
- Expiry date is required.
- Expiry dates earlier than manufacturing dates are rejected.
- Partial batch updates retain existing dates and enforce date-range validation.
- The browser date picker prevents selecting impossible calendar dates.

## Code0 Usage

The Code0 VS Code extension was used to inspect existing code, identify validation gaps, propose changes and apply targeted improvements.

### Activity 1: Duplicate SKU Validation
- Inspected product creation and update routes.
- Improved duplicate-key error handling.
- Changed duplicate SKU responses to HTTP 409 Conflict.
- Independently tested duplicate product creation and verified the error message.

### Activity 2: Stock Movement Validation
- Reviewed stock movement routes and database models.
- Improved quantity input validation and consistency between route and model validation.
- Tested valid stock-in, valid stock-out, excessive stock-out and negative stock adjustment scenarios.

### Activity 3: Batch Date Validation
- Reviewed batch model and create/update routes.
- Added strict date validation and manufacturing-expiry date comparison.
- Preserved optional manufacturing dates and existing expiry-status functionality.
- Tested valid batch creation, invalid date ordering and partial batch updates.

**How Code0 helped:** It helped understand the existing implementation, identify missing validation cases, propose focused code changes and review the resulting diffs.

**Independent verification:** Changes were reviewed and the relevant workflows were tested manually in the running application.

## Known Limitations

- Authentication and role-based authorization are not currently implemented.
- Expiry alerts are displayed within the application; automated notifications are not implemented.
- Advanced inventory analytics and downloadable reports are not currently available.
- Database availability depends on the MongoDB Atlas connection.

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