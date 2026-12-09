# MarketIQ - Smart Marketplace Search and Real-Time Analytics

**Release:** CO1 + CO2 + CO3 + CO4 + CO5 + CO6  
**Included sessions:** 01-36  
**Project scope:** Local synthetic-data prototype aligned to the supplied 36-session AEDS project plan.

## Technology stack

- Frontend: React 18 + Vite
- Backend: Node.js ES modules + Express
- Application database: MongoDB + Mongoose
- Companion SQL database: a separate PostgreSQL package in the seven-package set
- Data: 1,000 synthetic catalogue products, sample anonymous events and fixed deterministic vector fixtures

## Start in VS Code

1. Install Node.js 20+ (Node 22 recommended) and MongoDB Community Server, or prepare a MongoDB Atlas database.
2. Extract this ZIP and open the `Smart-Marketplace-MERN` folder in VS Code.
3. Copy `backend/.env.example` to `backend/.env`; set `MONGODB_URI=mongodb://127.0.0.1:27017/smart_marketplace` for local MongoDB.
4. Run `npm run install:all`, then `npm run seed`. The seed script clears and recreates the synthetic `products` and `events` collections in the configured database; never point it at data you need to preserve.
5. Run `npm test`, `npm run build`, then `npm run dev`. Open `http://localhost:5173`.

For screenshots-free step-by-step operation, setup and troubleshooting, read `docs/RUN_AND_TEST.md` and the separate `VS_Code_PostgreSQL_MERN_Detailed_Guide.md` included with the delivery.

## Included algorithms and sessions

- **CO1 / Sessions 1-6:** linear baseline, cost-model evidence, hardware-layout timing proxy, doubling array, fingerprint candidate checks with exact verification, profiling and design selection.
- **CO2 / Sessions 7-12:** CO2; CO2; CO2; CO2; CO2; CO2.
- **CO3 / Sessions 13-18:** CO3; CO3; CO3; CO3; CO3; CO3.
- **CO4 / Sessions 19-24:** CO4; CO4; CO4; CO4; CO4; CO4.
- **CO5 / Sessions 25-30:** CO5; CO5; CO5; CO5; CO5; CO5.
- **CO6 / Sessions 31-36:** CO6; CO6; CO6; CO6; CO6; CO6.

## API

Base URL: `http://localhost:5000/api`

| Method | Route | Purpose |
|---|---|---|
| GET | `/health` | API health |
| GET | `/products` | Product search/filter/pagination |
| GET | `/products/categories` | Category values |
| GET | `/analytics/overview` | Inventory and event totals |
| GET | `/analytics/events/recent` | Recent synthetic events |
| GET | `/sessions/1` ... `/sessions/N` | Execute each included session, where N is the release maximum |

## Important scope notes

See `docs/ALGORITHM_IMPLEMENTATION_AND_LIMITATIONS.md` for implementation details. Hardware-counter values are not fabricated; JavaScript timing is only a runtime proxy. Approximate structures report measured error on the supplied fixture. Guided traces are identified as traces rather than production implementations. The prototype does not include payment processing, actual customer data, paid APIs or production deployment, as these are outside the supplied project scope.
# Smart_Marketplace_Search_and_Real-Time_Analytics_System
