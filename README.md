# Module 6 Week 1 Day 1 Homework — React - Node - MongoDB (Task 1 & Task 2A)

**Student Name:** Migo Sea  
**Student GitHub:** [https://github.com/MigoSea](https://github.com/MigoSea)  
**Repository:** [m6-w1-d1-homework](https://github.com/MigoSea/m6-w1-d1-homework)  
**Course:** Full Stack Web Development (WEB503 / WEB803) — Westcliff University  
**Professor:** Dr. Wissam Ahmed / Rich Loke  

---

## 📌 Project Overview
This repository contains the complete implementation for **Module 6 Week 1 Day 1 Homework** (GAP Week 5 Day 1 Homework). The application demonstrates the backend foundation of a three-tier **React – Node.js – MongoDB** application for inventory management.

The assignment is divided into two primary milestones:
1. **Task 1: MongoDB Database & Data Import**
   - Inspection and formatting of `inventories.json` (MongoDB extended JSON format).
   - Importing the dataset into database `react-crud` and collection `inventories` using `mongoimport`.
   - Verification in MongoDB Compass.
2. **Task 2A: Backend Architecture (`node-mongo`)**
   - Configuration via `.env` file pointing to `mongodb://localhost:27017/react-crud`.
   - Mongoose ODM Model schema in `app/models/inventory.model.js`.
   - Express RESTful API routing in `app/routes/inventory.router.js`.
   - Full CRUD controller business logic in `app/controllers/inventory.controller.js`.
   - Express web server configured in `server.js` listening on port `8080`.
   - Placeholder directory `react-app/` created for Task 2B (frontend implementation).

---

## 📂 Project Structure
```text
m6-w1-d1-homework/
│
├── node-mongo/
│   ├── app/
│   │   ├── controllers/
│   │   │   └── inventory.controller.js    # CRUD controller functions (create, get, list, update, delete)
│   │   ├── models/
│   │   │   └── inventory.model.js         # Mongoose schema and model definition
│   │   └── routes/
│   │       └── inventory.router.js        # Express REST API route definitions
│   ├── .env                               # Environment database connection string
│   ├── package.json                       # Dependencies & start script
│   ├── server.js                          # Express server setup and MongoDB connection
│   └── inventories.json                   # Local data file
│
├── react-app/                             # Frontend placeholder for Task 2B
│   └── .gitkeep
│
├── screenshots/                           # Multi-portion visual verification screenshots
│   ├── 01_inventories_json_vscode.png
│   ├── 02_mongoimport_terminal.png
│   ├── 03_mongodb_compass_inventories.png
│   ├── 04_vscode_env_config.png
│   ├── 05_vscode_inventory_model.png
│   ├── 06_vscode_inventory_router.png
│   ├── 07_vscode_inventory_controller.png
│   ├── 08_vscode_server_setup.png
│   ├── 09_terminal_npm_start.png
│   └── 10_browser_api_inventories.png
│
├── inventories.json                       # Root dataset for mongoimport
├── .gitignore
└── README.md
```

---

## 🛠️ REST API Specification

| HTTP Method | Endpoint | Description | Request Body / Params | Response |
|:---|:---|:---|:---|:---|
| **POST** | `/api/inventory` | Create and save a new inventory item | `{ prodname, qty, price, status }` | `200 OK` (saved document) |
| **GET** | `/api/inventories` | Retrieve all inventory items | *None* | `200 OK` (array of items) |
| **GET** | `/api/inventory/:id` | Retrieve an inventory item by ID | `req.params.id` | `200 OK` (single item) |
| **PUT** | `/api/inventory` | Update an existing inventory item | `{ _id, prodname, qty, price, status }` | `200 OK` (updated item) |
| **DELETE** | `/api/inventory/:id` | Remove an inventory item by ID | `req.params.id` | `200 OK` (`{}`) |

---

## 🚀 Setup & Execution Instructions

### 1. Database Setup (Task 1)
Make sure MongoDB server is running:
```bash
mongod
```
Import the JSON dataset into MongoDB:
```bash
mongoimport --db react-crud --collection inventories --drop --file inventories.json
```

### 2. Backend Server Setup (Task 2A)
Navigate to the `node-mongo` directory:
```bash
cd node-mongo
```
Install all required dependencies:
```bash
npm install
```
Start the Node.js Express server:
```bash
npm start
```
Expected terminal output:
```text
App listening at http://:::8080
Mongoose connection open
```

### 3. Verify in Browser
Open your browser and navigate to:
```text
http://localhost:8080/api/inventories
```
All 5 imported items will be returned in JSON format.

---

## 📸 Visual Verification & Multi-Portion Screenshots

| Portion # | Description | Image Preview |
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

---

## 👤 Author
**Migo Sea**  
Westcliff University — Full Stack Web Development  
GitHub: [https://github.com/MigoSea](https://github.com/MigoSea)
