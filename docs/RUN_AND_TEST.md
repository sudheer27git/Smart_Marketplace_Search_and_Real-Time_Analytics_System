# Run and Test this Release

This release contains CO1 + CO2 + CO3 + CO4 + CO5 + CO6 and supports Sessions 1-36.

From the project root in VS Code terminal:

```bash
npm run install:all
# Copy backend/.env.example to backend/.env and set MONGODB_URI
npm run seed
npm test
npm run build
npm run dev
```

Open `http://localhost:5173`. The API listens on `http://localhost:5000`. Session experiments are available from the course workbench.

The app requires a running local MongoDB instance or MongoDB Atlas connection string. Never commit `.env`.
