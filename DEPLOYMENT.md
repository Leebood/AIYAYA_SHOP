# Aiyaya Shop Deployment

This project is now prepared to deploy as one Node.js web service.

## What the server does

- Serves the public homepage at `/`
- Serves `Aiyayafrontpage.html`, `admin.html`, `sss.jpg`, and other static files
- Serves product APIs at `/api/products`
- Serves uploaded images at `/uploads/...`
- Uses `DATA_DIR=/data` on Render so product data and uploads can persist

## Publish With Render

1. Create a GitHub repository for this folder.
2. Upload or push all project files to GitHub.
3. Go to Render and choose **New +** > **Blueprint**.
4. Connect your GitHub repository.
5. Render should detect `render.yaml`.
6. Deploy the service.

The included `render.yaml` uses a `starter` web service because Render only supports persistent disks on paid web services. The disk is needed if you want uploaded products and images to survive restarts/redeploys.

After deployment:

- Public shop: `https://your-render-url.onrender.com/`
- Admin page: `https://your-render-url.onrender.com/admin.html`
- Product API: `https://your-render-url.onrender.com/api/products`

## Local Testing

```bash
npm start
```

Then open:

- `http://localhost:3000/`
- `http://localhost:3000/admin.html`

## Current Admin Login

The current admin key is inside `admin.html`:

```js
ADMINaiyaya888
```

For real production security, move admin login protection into the backend before sharing the admin page publicly.
