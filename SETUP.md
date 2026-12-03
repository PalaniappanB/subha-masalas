# Anjarai Home Masalas — website

A free website for ordering home-made masalas. Customers order through WhatsApp,
track their order on the site, and the seller manages orders, stats and products
from a dashboard. Everything here runs on free plans with no card required.

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | The whole website: shop, cart, tracking and seller dashboard |
| `img/` | Product pictures (illustrations until the seller uploads photos) |
| `config.js` | The only file you edit: WhatsApp number, owner email, Firebase keys |
| `firestore.rules` | Security rules for the free Firebase database |

## Two modes

**Preview mode (default).** `firebase: null` in `config.js`. The site works fully, but
orders and product changes are saved only in each visitor's own browser. Use this to
show the client. "See the seller side" in the top bar opens the dashboard with sample data.

**Live mode.** Add free Firebase keys to `config.js`. Orders, tracking and products are
shared between all customers and the seller, and the dashboard needs the owner's login.

## Going live (about 10 minutes, free, no card)

1. Go to https://console.firebase.google.com and sign in with the shop's Google account.
   Click **Create a project**, name it (e.g. `anjarai-masalas`), turn Google Analytics off,
   and create it. New projects are on the free **Spark** plan. Don't upgrade.
2. **Build → Firestore Database → Create database.** Choose location `asia-south1 (Mumbai)`,
   start in **production mode**.
3. Open the **Rules** tab. Paste everything from `firestore.rules`, replace
   `OWNER@EXAMPLE.COM` with the owner's email, and press **Publish**.
4. **Build → Authentication → Get started.** Under **Sign-in method**, enable
   **Anonymous** and **Email/Password**.
5. Still in Authentication, open **Users → Add user**. Enter the owner's email and a
   strong password. This is the seller login.
6. Authentication → **Settings → Authorized domains → Add domain**: add the website's
   domain (for example `storieswithsiva.github.io` or `your-site.netlify.app`).
7. **Project settings (gear icon) → General → Your apps → Web (`</>`).** Register the
   app (no hosting needed) and copy the `firebaseConfig` block.
8. In `config.js`, paste it as `firebase: { ... }`, set `ownerEmail` to the owner's
   email and `whatsapp` to the shop's WhatsApp number. Upload the changed file.
9. Open the website → footer **Seller login** → log in → **Products → Add 6 starter
   masalas** (or add your own), then **Shop settings** to confirm the WhatsApp number.

Firebase keys in `config.js` are meant to be public. The rules in step 3 are what keep
orders private and let only the owner change products.

## Why photos are stored the way they are

Firebase's file storage now needs a paid plan, so the dashboard shrinks each uploaded
photo in the browser (to about 50–100 KB) and saves it with the product in the free
database instead. Square photos look best.

## Free limits (more than enough for a small shop)

- Firebase Spark: tens of thousands of reads and writes per day, 1 GB database.
- Hosting on GitHub Pages or Netlify: free for a site this size.
- WhatsApp ordering uses normal `wa.me` links: free.

## Before taking real orders

- FSSAI registration (Basic Registration for small turnover; confirm the category on
  foscos.fssai.gov.in) and show the number in the footer and on packs.
- Add a privacy policy and a refund policy page.
- Replace the sample WhatsApp number and the sample prices.
