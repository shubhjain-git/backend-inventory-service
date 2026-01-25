# Green Mart - Backend Inventory Service

The **Inventory Service** manages stock levels for products across the Green Mart platform. It provides real-time updates on product availability and integrates with the Product Service.

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (Local or Atlas)
- npm / pnpm / yarn

### Setup

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Environment Configuration:**
   Create a `.env` file from `env.example`:
   ```bash
   cp env.example .env
   ```
   Fill in the values:
   - `MONGO_URI`: MongoDB connection string
   - `PORT`: Service port (default: 4001)

3. **Seed Data:**
   Initialize the database with dummy inventory:
   ```bash
   npm run seed
   ```

4. **Start the Service:**
   ```bash
   # Development mode with nodemon
   npm run dev

   # Production mode
   npm start
   ```

## 📂 Project Structure

```text
backend-inventory-service/
├── src/
│   ├── config/         # App configurations (db connection)
│   ├── handlers/       # Request logic handlers
│   ├── models/         # Mongoose schemas/models
│   ├── repositories/   # Data access layer
│   ├── routes/         # Express routes
│   ├── services/       # Business logic
│   ├── server.js       # Entry point
│   └── seed.js         # database seeding script
├── .env                # Environment variables (gitignored)
├── env.example         # Template for .env
├── package.json        # Dependencies and scripts
└── README.md           # Documentation
```

## 🛠️ Tech Stack

- **Framework:** Express.js
- **Database:** MongoDB (via Mongoose)
- **HTTP Client:** Axios (for inter-service communication)
- **Runtime:** Node.js (CommonJS)

## 📡 API Endpoints (Quick Reference)

- `GET /inventory/:productId` - Get stock info for a product
- `PUT /inventory/:productId` - Update stock level
- `GET /health` - Service health check
