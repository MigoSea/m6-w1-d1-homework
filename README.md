# Full Stack React – Node.js – MongoDB Inventory Management System

**Student Name:** Migo Sea  
**Student GitHub:** [https://github.com/MigoSea](https://github.com/MigoSea)  
**Repository:** [m6-w1-d1-homework](https://github.com/MigoSea/m6-w1-d1-homework)  
**Course:** Full Stack Web Development (WEB503 / WEB803) — Westcliff University  
**Professor:** Dr. Wissam Ahmed / Rich Loke  

---

## 📌 Project Overview
This repository contains the complete implementation for **Module 6 Week 1 Homework** (GAP Week 5 Homework), built across two consecutive commits:
1. **Commit #1 (Task 1 & Task 2A): Backend Architecture (`node-mongo`) & MongoDB Database**
   - Seed data formatting and inspection in `inventories.json`.
   - Database import into MongoDB database `react-crud` and collection `inventories` via `mongoimport`.
   - Node.js Express server setup with `.env` configuration.
   - Mongoose schema model (`inventory.model.js`).
   - Express REST API router (`inventory.router.js`).
   - Full CRUD controller methods (`inventory.controller.js`).
2. **Commit #2 (Task 2B): Frontend Application (`react-app`)**
   - Single-page application built with React, Reactstrap (Bootstrap 5), and React Router v6.
   - Navigation bar component (`Navbar.js`) with responsive dark styling and brand link.
   - Landing home component (`Home.js`) with call-to-action button to manage inventories.
   - Inventory list table (`InventoryList.js`) fetching all items from `/api/inventories`, displaying status, and providing edit/delete triggers.
   - Dynamic inventory edit and add form (`InventoryEdit.js`) fetching single items from `/api/inventory/:id` and handling both `PUT` updates and `POST` insertions.
   - Client-side routing configuration in `App.js` with proxy connection to Express backend on `http://localhost:8080`.

---

## 📂 Project Structure
```text
m6-w1-d1-homework/
│
├── node-mongo/                                # Backend Express + MongoDB (Task 2A - Commit #1)
│   ├── app/
│   │   ├── controllers/
│   │   │   └── inventory.controller.js        # CRUD controller functions (create, get, list, update, delete)
│   │   ├── models/
│   │   │   └── inventory.model.js             # Mongoose schema and model definition
│   │   └── routes/
│   │       └── inventory.router.js            # Express REST API route definitions
│   ├── .env                                   # Environment database connection string
│   ├── package.json                           # Dependencies & start script
│   ├── server.js                              # Express server setup and MongoDB connection
│   └── inventories.json                       # Local data file
│
├── react-app/                                 # Frontend React Application (Task 2B - Commit #2)
│   ├── public/
│   │   └── index.html                         # HTML template
│   ├── src/
│   │   ├── App.css                            # Application styles
│   │   ├── App.js                             # React Router v6 route configuration
│   │   ├── Home.js                            # Home screen component
│   │   ├── index.js                           # React DOM root render
│   │   ├── InventoryEdit.js                   # Add / Edit inventory form component
│   │   ├── InventoryList.js                   # Inventory list table component
│   │   └── Navbar.js                          # Navigation header component
│   └── package.json                           # React dependencies & proxy ("http://localhost:8080")
│
├── screenshots/                               # Multi-portion visual verification screenshots
│   ├── 01_inventories_json_vscode.png
│   ├── 02_mongoimport_terminal.png
│   ├── 03_mongodb_compass_inventories.png
│   ├── 04_vscode_env_config.png
│   ├── 05_vscode_inventory_model.png
│   ├── 06_vscode_inventory_router.png
│   ├── 07_vscode_inventory_controller.png
│   ├── 08_vscode_server_setup.png
│   ├── 09_terminal_npm_start.png
│   ├── 10_browser_api_inventories.png
│   ├── 11_vscode_navbar.png
│   ├── 12_vscode_home.png
│   ├── 13_vscode_inventory_list.png
│   ├── 14_vscode_inventory_edit.png
│   ├── 15_vscode_app_routes.png
│   ├── 16_vscode_package_json.png
│   ├── 17_terminal_react_npm_start.png
│   ├── 18_browser_home_screen.png
│   ├── 19_browser_inventory_list.png
│   ├── 20_browser_edit_inventory.png
│   ├── 21_browser_add_inventory.png
│   └── 22_browser_inventory_after_add.png
│
├── inventories.json                           # Root dataset for mongoimport
├── .gitignore
└── README.md
```

---

## 🛠️ REST API Specification (Backend)

| HTTP Method | Endpoint | Description | Request Body / Params | Response |
|:---|:---|:---|:---|:---|
| **POST** | `/api/inventory` | Create and save a new inventory item | `{ prodname, qty, price, status }` | `200 OK` (saved document) |
| **GET** | `/api/inventories` | Retrieve all inventory items | *None* | `200 OK` (array of items) |
| **GET** | `/api/inventory/:id` | Retrieve an inventory item by ID | `req.params.id` | `200 OK` (single item) |
| **PUT** | `/api/inventory` | Update an existing inventory item | `{ _id, prodname, qty, price, status }` | `200 OK` (updated item) |
| **DELETE** | `/api/inventory/:id` | Remove an inventory item by ID | `req.params.id` | `200 OK` (`{}`) |

---

## 🖥️ Frontend Architecture & Components (Task 2B)

### 1. `Navbar.js`
- Renders a responsive Bootstrap navigation bar using `reactstrap`.
- Styled with `navbar-dark bg-dark px-5`.
- Provides brand navigation link back to `/`.

### 2. `Home.js`
- Welcome screen for users.
- Houses the `AppNavbar` and a fluid container containing a `"Manage Inventory List"` button.
- Routes users seamlessly to `/inventories`.

### 3. `InventoryList.js`
- Fetches all inventory documents from `/api/inventories` during `componentDidMount`.
- Renders a clean Bootstrap data table with columns: **Product Name**, **Quantity**, **Price**, **Status**, and **Actions**.
- Each item includes action buttons:
  - **Edit** (Primary Blue): Navigates to `/inventories/:id`.
  - **Delete** (Danger Red): Dispatches a `DELETE` request to `/api/inventory/:id` and updates local state dynamically.
- Includes a top-right `"Add inventory"` button linking to `/inventories/new`.

### 4. `InventoryEdit.js`
- Dual-purpose component for both **editing existing items** and **adding new inventory items**.
- Dynamically checks URL parameter `id`:
  - If `id !== 'new'`, fetches item data from `/api/inventory/:id` and populates the form with header `"Edit Inventory"`.
  - If `id === 'new'`, displays blank inputs with header `"Add Inventory"`.
- Uses controlled form inputs (`handleChange`) for `prodname`, `qty`, `price`, and `status`.
- Dispatches `PUT` (if `_id` exists) or `POST` (if new) to `/api/inventory` on submit, followed by automatic redirect to `/inventories`.
- Includes standard `withRouter` HOC wrapper for seamless React Router v6 compatibility.

### 5. `App.js` & React Router
Configured with `<Routes>` and client-side routes:
- `/` ➔ `<Home />`
- `/inventories` ➔ `<InventoryList />`
- `/inventories/:id` ➔ `<InventoryEdit />`

---

## 🚀 Setup & Execution Instructions

### 1. Database Setup
Ensure MongoDB daemon is running:
```bash
mongod
```
Import the initial inventory documents into the database:
```bash
mongoimport --db react-crud --collection inventories --drop --file inventories.json
```

### 2. Backend Server Execution (`node-mongo`)
Open a terminal in the backend directory:
```bash
cd node-mongo
npm install
npm start
```
The server will start on port 8080:
```text
App listening at http://:::8080
Mongoose connection open
```

### 3. Frontend Application Execution (`react-app`)
Open a second terminal in the frontend directory:
```bash
cd react-app
npm install
npm start
```
The React development server will start and open your browser at:
```text
http://localhost:3000
```
API requests made by React components are automatically forwarded to `http://localhost:8080` via the `"proxy"` configured in `package.json`.

---

## 📸 Visual Verification & Multi-Portion Screenshots

### Part 1: Backend Implementation (Commit #1)
| Portion # | Description | File Path |
|:---|:---|:---|
| **Portion 1** | Data setup: `inventories.json` in VS Code | `screenshots/01_inventories_json_vscode.png` |
| **Portion 2** | Terminal: `mongoimport` 5 documents to `react-crud` | `screenshots/02_mongoimport_terminal.png` |
| **Portion 3** | MongoDB Compass: `react-crud.inventories` collection (5 docs) | `screenshots/03_mongodb_compass_inventories.png` |
| **Portion 4** | Backend configuration: `.env` file | `screenshots/04_vscode_env_config.png` |
| **Portion 5** | Mongoose Model: `inventory.model.js` | `screenshots/05_vscode_inventory_model.png` |
| **Portion 6** | Express Router: `inventory.router.js` | `screenshots/06_vscode_inventory_router.png` |
| **Portion 7** | CRUD Controller: `inventory.controller.js` | `screenshots/07_vscode_inventory_controller.png` |
| **Portion 8** | Server & DB connection: `server.js` | `screenshots/08_vscode_server_setup.png` |
| **Portion 9** | Terminal execution: `npm start` server listening & Mongoose open | `screenshots/09_terminal_npm_start.png` |
| **Portion 10** | Browser API verification: `http://localhost:8080/api/inventories` | `screenshots/10_browser_api_inventories.png` |

### Part 2: Frontend Implementation (Commit #2)
| Portion # | Description | File Path |
|:---|:---|:---|
| **Portion 11** | VS Code: `Navbar.js` component implementation | `screenshots/11_vscode_navbar.png` |
| **Portion 12** | VS Code: `Home.js` component implementation | `screenshots/12_vscode_home.png` |
| **Portion 13** | VS Code: `InventoryList.js` table & API fetch | `screenshots/13_vscode_inventory_list.png` |
| **Portion 14** | VS Code: `InventoryEdit.js` dynamic form & submission | `screenshots/14_vscode_inventory_edit.png` |
| **Portion 15** | VS Code: `App.js` with React Router v6 `<Routes>` | `screenshots/15_vscode_app_routes.png` |
| **Portion 16** | VS Code: `package.json` dependencies & proxy setup | `screenshots/16_vscode_package_json.png` |
| **Portion 17** | Terminal: `npm start` running React dev server on port 3000 | `screenshots/17_terminal_react_npm_start.png` |
| **Portion 18** | Browser UI: Home Screen (`/`) with Navbar & button | `screenshots/18_browser_home_screen.png` |
| **Portion 19** | Browser UI: Inventory List (`/inventories`) table with items | `screenshots/19_browser_inventory_list.png` |
| **Portion 20** | Browser UI: Edit Inventory (`/inventories/:id`) pre-filled | `screenshots/20_browser_edit_inventory.png` |
| **Portion 21** | Browser UI: Add Inventory (`/inventories/new`) empty form | `screenshots/21_browser_add_inventory.png` |
| **Portion 22** | Browser UI: Inventory List updated with newly added item | `screenshots/22_browser_inventory_after_add.png` |

---

## 👤 Author
**Migo Sea**  
Westcliff University — Full Stack Web Development  
GitHub: [https://github.com/MigoSea](https://github.com/MigoSea)  
Repository: [https://github.com/MigoSea/m6-w1-d1-homework](https://github.com/MigoSea/m6-w1-d1-homework)
