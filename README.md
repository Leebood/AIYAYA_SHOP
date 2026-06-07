Aiyaya Shop — simple backend for sellers

Requirements
- Node.js 16+ (or compatible)

Install & run

```bash
cd server
npm install
npm start
```

API

- GET /api/products
  - Returns JSON array of products.

- POST /api/products
  - Accepts multipart/form-data (recommended) or JSON.
  - Fields: `title` (required), `price` (required), `description`, `category`, `image` (optional URL or file field name `image`).
  - If uploading an image, include file under field name `image`. The server will store it in `server/uploads` and return a product with `image` pointing to `/uploads/<filename>`.

Examples

Create with curl (JSON):

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Product","price":12.5,"description":"Nice","category":"test","image":"/uploads/example.jpg"}'
```

Create with file upload:

```bash
curl -X POST http://localhost:3000/api/products \
  -F "title=Shirt" -F "price=19.99" -F "description=Nice shirt" \
  -F "image=@/path/to/local.jpg" \
  http://localhost:3000/api/products
```

Notes
- Uploaded images are stored in `server/uploads` and served at `/uploads/<filename>`.
- Products are stored in `server/products.json` as a simple datastore. For production use, replace with a real database.
