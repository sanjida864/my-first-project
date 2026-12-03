# Doctor Money
npm install && npm run dev  (open http://localhost:3000). Deploy: push to GitHub, import in Vercel.
Without MONGODB_URI the APIs use in-memory demo storage. With it, they use MongoDB.
API: /api/orders /api/transactions /api/products /api/customers (GET ?page=, POST with optional Idempotency-Key), /api/audit.
The interactive UI is public/demo.html (served at /app and /demo-user). It has its own in-memory store and is NOT yet wired to the APIs. See /audit.

## Deploy
1. Unzip, `git init`, commit, push to GitHub.
2. Vercel: Add New Project, import the repo (framework: Next.js, no changes needed).
3. Create a MongoDB Atlas cluster, allow 0.0.0.0/0 in Network Access, copy the connection string.
4. Vercel project Settings > Environment Variables: MONGODB_URI = your string. Redeploy.
5. Open the Vercel URL. /api/state returns source "mongodb" when connected.
