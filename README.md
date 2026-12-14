# Sunset Liquor website
**Run:** open `index.html`, or run `python3 -m http.server` here and visit http://localhost:8000.
**Deploy:** upload the folder's contents to any static host (Netlify, Cloudflare Pages, cPanel). Check the host permits alcohol businesses.

- **WhatsApp number:** `js/config.js` → `whatsapp`, digits with country code. While blank, WhatsApp asks the visitor to pick a contact, so set it before launch.
- **Offer:** save your image as `assets/offers/offer.jpg`. Replace it any time. No file means no popup. If a CDN caches aggressively, purge it.
- **Products:** copy photos into `assets/products/`, then add a block to `js/products.js` (template inside). Delete the block to remove it. Transparent PNG/WebP, about 900×1200, under 200 KB works best.
- **Logo:** replace `assets/logo/logo.png` (light lettering, transparent background).
- **Contact, social, ages:** `js/config.js`.

**Before launch:** the age gate is a browser-side self-declaration, not identity verification. Confirm the ages and your province's liquor advertising rules (including for discounts) with the provincial regulator.
