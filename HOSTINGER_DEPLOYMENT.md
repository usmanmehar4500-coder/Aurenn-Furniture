# Deploying Stylish Furniture to Hostinger

This project is fully configured and optimized for direct deployment on Hostinger (Shared Hosting, Cloud Hosting, or VPS).

## Quick Deployment Steps

### Option A: Uploading the Pre-Built Files (Fastest)

1. Run the build command (already compiled):
   ```bash
   npm run build
   ```
   Before building, set `VITE_WHATSAPP_BUSINESS_NUMBER` in `.env` to your WhatsApp Business number in international format using digits only (for example, `923224284394`). If unset, the current Auren Living contact number is used.
2. Open Hostinger **hPanel** and navigate to **File Manager** (or connect via FTP/SFTP).
3. Go to the `public_html` directory of your domain.
4. Upload all files and folders inside the `dist/` directory into `public_html`:
   - `index.html`
   - `.htaccess` (Ensures client-side routing works on page refresh)
   - `assets/` folder containing images, stylesheets, and scripts
5. Visit your domain — your luxury furniture store is now live!

---

### Option B: Deploying via Git or Node.js on Hostinger

If your Hostinger plan supports Node.js or Git deployment:
1. Push this repository to your Git provider (GitHub / GitLab).
2. In Hostinger hPanel under **Advanced > Git**, clone your repository.
3. Build command:
   ```bash
   npm install && npm run build
   ```
4. Point your domain document root to the `dist` directory.

---

## Included Hostinger Optimizations

- **Apache/LiteSpeed Rewrite (.htaccess):** Handles client-side SPA routing so deep links (e.g. `#/shop`, `#/product/arden-curved-boucle-sofa`, `#/cart`) work without 404 errors.
- **Relative Asset Paths:** `base: './'` is configured in `vite.config.ts`, ensuring all images, CSS, and JS resolve properly regardless of directory depth.
- **Client-Side Persistence:** Shopping cart and saved wishlists use browser `localStorage`, maintaining user state across browser refreshes without requiring external database provisioning.
- **Responsive WebP/AVIF Support & High-Resolution Imagery:** Built-in lazy loading and responsive image sizing for high performance on mobile devices.
