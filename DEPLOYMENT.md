# Aiyaya Shop Deployment

This project is prepared to deploy as one real Node.js web service.

## What the server does

- Serves the public homepage at `/`
- Serves `Aiyayafrontpage.html`, `admin.html`, `sss.jpg`, and other static files
- Serves product APIs at `/api/products`
- Serves uploaded images at `/uploads/...`
- Uses `DATA_DIR=/data` on Render so product data and uploads can persist
- Protects admin changes with server-side `ADMIN_KEY` and `ADMIN_TOKEN`

## Publish With Render

1. Create a GitHub repository for this folder.
2. Upload or push all project files to GitHub.
3. Go to Render and choose **New +** > **Blueprint**.
4. Connect your GitHub repository.
5. Render should detect `render.yaml`.
6. When Render asks for environment variables, set `ADMIN_KEY` to your private admin password.
7. Deploy the service.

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

Set the admin key in Render as an environment variable:

```txt
ADMIN_KEY=your-private-password
```

Do not put the real admin password in GitHub.

## Custom Domain

After Render deploys, open your service in Render and go to **Settings > Custom Domains**.

Add your domain, then update your domain DNS provider with the records Render gives you.
