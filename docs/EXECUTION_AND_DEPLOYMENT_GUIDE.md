# Execution Guide - CO1 + CO2 + CO3 + CO4 + CO5 + CO6

This package is designed for local teaching and demonstration. Follow the full `VS_Code_PostgreSQL_MERN_Detailed_Guide.md` supplied beside the ZIP files.

## Quick run

```bash
npm run install:all
# Copy backend/.env.example to backend/.env and configure MONGODB_URI
npm run seed
npm test
npm run build
npm run dev
```

Visit `http://localhost:5173`; the API uses port 5000. The workbench exposes Sessions 01-36.

## API session execution

Call `GET http://localhost:5000/api/sessions/SESSION_NUMBER` for an included session. Sessions beyond 36 are not included in this release and return HTTP 404.

## Database boundary

The React/Express app uses MongoDB. The PostgreSQL ZIP is a separate SQL companion and does not replace the Mongoose database connection.
