<div align="center">

# 🍕 PizzaHub

### Hot & fresh pizza, straight from local ovens

A full-stack pizza ordering & delivery platform where **customers** order ahead from local
pizzerias, **vendors** publish admin-approved menus and manage orders, and **admins**
run the whole marketplace — users, approvals and payments.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![JavaScript](https://img.shields.io/badge/JavaScript-%23F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Better Auth](https://img.shields.io/badge/Better_Auth-16130E?style=for-the-badge)](https://www.better-auth.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com)
[![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white)](https://stripe.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

**[🔴 Live Demo](https://pizzahub-client-one-gamma.vercel.app)** · **[Server Repository](https://github.com/miraj-dinajpur/pizzahub_server)** · **[API Health](https://pizzahub-server-glz0.onrender.com/api/health)**

<img src="docs/screenshots/home.jpg" alt="PizzaHub homepage — poster hero with arch pizza photo" width="920">

</div>

---

## 📸 Screenshots

| Homepage | Browse Menu |
|:---:|:---:|
| <img src="docs/screenshots/home.jpg" alt="PizzaHub homepage"> | <img src="docs/screenshots/browse-menu.jpg" alt="Browse menu with search, filters and premium items"> |

---

## ✨ Features by Role

| | 👤 Customer | 🧑‍🍳 Vendor | 🛡️ Admin |
|---|---|---|---|
| **Discover** | Browse + search, filter by category/location, sort by price | — | — |
| **Details & Order** | Multi-image details, order form (date, address, message), duplicate-order guard | Can't order own items | Can't place customer orders |
| **Dashboard** | Overview stats, My Orders (cancel pending, status timeline, expandable details) | Overview + charts, Add/Edit/Delete items, activate/deactivate | Platform stats + chart |
| **Orders** | Track Pending → Accepted/Rejected/Cancelled | Accept/Reject incoming orders (pending only, once) | View all orders |
| **Monetization** | — | Free: max 3 items · Premium ($25): unlimited + badge + featured placement | Approve/Reject verified payments |
| **Management** | Profile settings | Subscription page (locked while payment pending) | Users (search/filter/block), menu approvals, transactions (read-only amounts) |

**Platform-wide:** email/password + Google sign-in · role-based redirects & route protection
(`proxy.js` + server JWT) · dark/light mode · toast notifications · loading skeletons ·
custom 404 · fully responsive · Framer Motion animations · client-side image
compression + parallel Cloudinary uploads.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 (App Router, **JavaScript only**), React 19 |
| Styling | Tailwind CSS v4, ShadCN-style components (`src/app/components/ui`) |
| Auth | Better Auth (MongoDB adapter, JWT plugin, Google OAuth) |
| Data | Express API (`pizzahub-server`) via JWT Bearer tokens (JWKS-verified) |
| Payments | Stripe Checkout + backend verify + webhook |
| Images | Cloudinary (server-side upload proxy, secrets stay server-side) |
| Animation/Charts | Framer Motion, Recharts |
| Deployment | Vercel (client) · Render (server) |

**npm packages:** `next`, `react`, `react-dom`, `better-auth`, `mongodb`, `stripe`,
`tailwindcss`, `@tailwindcss/postcss`, `framer-motion`, `recharts`, `lucide-react`, `sonner`.

---

## 🚀 Run Locally

**Prerequisites:** Node.js 18+, MongoDB Atlas cluster (or local MongoDB), Stripe/Cloudinary/Google/ImgBB-free test keys as needed.

```bash
# 1) Start the server first (separate repo)
git clone https://github.com/miraj-dinajpur/pizzahub_server.git
cd pizzahub_server
cp .env.example .env        # fill MongoDB URI, CLIENT_URL, Stripe + Cloudinary keys
npm install
npm run dev                 # http://localhost:8000

# 2) Then the client
git clone https://github.com/miraj-dinajpur/pizzahub_client.git
cd pizzahub_client
cp .env.local.example .env.local   # fill values (see table below)
npm install
npm run dev                 # http://localhost:3000
```

> 💡 **Two terminals must run together** — login happens on the client (Next.js
> Better Auth), all data APIs live on the Express server.

### 🔐 Environment Variables (client `.env.local`)

| Variable | Purpose |
|---|---|
| `BETTER_AUTH_URL` | Client origin, e.g. `http://localhost:3000` |
| `BETTER_AUTH_SECRET` | Auth/JWT signing secret (server-side only, 32+ chars) |
| `NEXT_PUBLIC_SERVER_URL` | Express server URL (`http://localhost:8000` locally) |
| `MONGODB_URI` | MongoDB connection for the auth adapter |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key |
| `STRIPE_SECRET_KEY` / `STRIPE_PRICE_ID` | Stripe secret + Premium price (server-side only) |

---

## 📁 Project Structure

```
src/
├── proxy.js                  # Route protection (session + role redirect)
├── app/
│   ├── lib/                  # auth.js · auth-client.js · api.js · payment.js · stripe.js · server.js
│   ├── components/           # Navbar · Footer · MenuCard · ThemeProvider · ui/
│   ├── api/auth/[...all]/    # Better Auth handler
│   ├── api/checkout_sessions/# Stripe Checkout Session route
│   ├── (dashboard)/dashboard/
│   │   ├── customer/         # Overview · My Orders (timeline)
│   │   ├── vendor/           # Overview · My Menu · Add Item · Orders · Subscription
│   │   ├── admin/            # Overview · Users · Menu Items · Transactions
│   │   └── profile-settings/
│   ├── menu/                 # Browse + [id] details & order form
│   ├── login/ · signup/ · payment-success/ · payment-cancel/
│   └── page.js               # Homepage
└── app/globals.css
```

---

## 💳 How Premium Works

1. Vendor clicks **Upgrade to Premium** (price is shown on the card before leaving the site)
2. `POST /api/checkout_sessions` creates a Stripe session (`customer_email` + `metadata.userId` from the session — never from the client)
3. Stripe redirects to `/payment-success`, which calls the backend `checkout-verify` — the server re-retrieves the session from Stripe and checks `paid`, metadata owner, price and quantity
4. The verified payment is recorded as **Pending** in `transactions`; the subscription page locks the payment button
5. An **admin approves** it in Transactions → vendor instantly becomes Premium (unlimited items, badge, featured placement)

Test card: `4242 4242 4242 4242` (any future expiry/CVC).

---

## 🏆 Challenge Requirements — Implementation

1. **Advanced search & sorting** — `GET /api/menu?search=&category=&location=&sort=price_asc|price_desc|newest&page=&limit=`
2. **JWT verification** — tokens from Better Auth (`authClient.token()`) are verified on Express via JWKS (`<CLIENT_URL>/api/auth/jwks`); expired/invalid tokens get **401**, wrong role **403**
3. **Professional appearance** — custom neo-brutalist poster identity (ink/paper/tomato), consistent buttons, equal-height cards, responsive everywhere

---

## 🌐 Deployment

| Piece | Platform | Notes |
|---|---|---|
| Client | Vercel | Set all env vars above; `BETTER_AUTH_URL` = Vercel domain, then redeploy |
| Server | Render | `npm start`; env: `MONGODB_URI`, `CLIENT_URL` (Vercel URL), `STRIPE_*`, `CLOUDINARY_URL` |

After deploying: add Google redirect `https://<vercel-domain>/api/auth/callback/google`,
register the Stripe webhook `https://<render-domain>/api/payments/webhook`, and promote
your account to admin by setting `role: "admin"` in MongoDB's `user` collection.

<div align="center">

**Built with 🍕 by PizzaHub — hot, fresh and admin-approved.**

</div>
