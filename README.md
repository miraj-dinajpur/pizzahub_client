# PizzaHub — Client (Next.js 16, JavaScript)

PizzaHub is a pizza ordering & delivery platform: customers browse local pizzerias and order ahead, vendors manage menus/orders and upgrade to Premium, admins review items, users and transactions. This repo is the **frontend only** — every API call goes to the separate Express server in the `pizzahub-server` repo (no Next.js API routes anywhere).

## Features
- Home: oven-dark banner, ≥6 featured approved items (premium vendors first), 6 pizza categories, *Why Choose PizzaHub?*, *How PizzaHub Works*, Framer Motion reveals
- Browse Menu: search (debounced), category + location filters, **price sort low→high / high→low**, pagination, skeleton loading, empty/error states with retry; filters sync to the URL
- Item details `/menu/[id]`: multi-image gallery, vendor info + Premium badge, order form (delivery date/address/message); logged-out users are sent to Sign In with a return path; vendors/admins see why they can't order
- Auth: email/password + Google via Better Auth client; role-based redirects (customer/vendor/admin dashboards); password rules enforced (6+ chars, upper + lower)
- Dashboards (one shared sidebar layout, role-gated):
  - Customer: overview stats, My Orders (cancel pending, status timeline, expandable details), profile settings
  - Vendor: overview with Recharts, Add/My Menu Items (ImgBB upload, edit incl. image replace, activate/deactivate), incoming orders accept/reject, Subscription (Stripe Checkout)
  - Admin: platform stats + chart, Manage Users (search, role + plan filters, block/unblock), Manage Menu Items (approve/reject/deactivate/delete), Transactions (read-only)
- **Stripe flow**: Upgrade → Express creates Checkout Session → Stripe → `/payment-success` **polls** until the server webhook activates Premium (never trusted from the redirect) → `/payment-cancel`
- Dark/light mode (persisted, no-flash init), toast notifications (no `alert()` except delete confirmations), custom 404
- `src/proxy.js` (Next.js 16 middleware rename) gates `/dashboard/*`, `/menu/[id]`, payment pages via an auth indicator cookie and redirects to `/signin?redirect=…`. Real authorization is server-side (JWT + role middleware on Express) — see the server README.

## Tech stack (npm)
`next` 16 + `react` 19 (App Router, **JavaScript only**), `tailwindcss` v4, `better-auth` (react client), `framer-motion`, `recharts`, `lucide-react`, `sonner`. ShadCN-style components are hand-built under `src/app/components/ui/` (button/input/badge patterns) to keep the repo dependency-light while following the same composition style.

## Run locally
```bash
npm install
cp .env.local.example .env.local   # NEXT_PUBLIC_SERVER_URL=http://localhost:8000
npm run dev                        # http://localhost:3000  (start the server repo first)
npm run build                      # production build check
```

## Environment variables
| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_SERVER_URL` | Express server base URL (localhost:8000 locally, Render URL in prod) |
| `BETTER_AUTH_URL` / `BETTER_AUTH_SECRET` | Better Auth (this app's origin; secret stays server-side in Next) |
| `MONGODB_URI` | MongoDB connection for the auth adapter (server-side only) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key |
| `STRIPE_SECRET_KEY` / `STRIPE_PRICE_ID` | Stripe secret key + Premium price (server-side only) |

No secrets belong in this repo. `BETTER_AUTH_SECRET`, Stripe secret keys, ImgBB key and MongoDB URI live only on the server.

## Deployment (Vercel)
Framework preset: Next.js. Root directory: this repo. Env: `NEXT_PUBLIC_SERVER_URL=<render-url>`. After deploying, set the server's `CLIENT_URL` to this Vercel URL and register the Stripe webhook on the server (see server README). Test card for Stripe: `4242 4242 4242 4242`.

## Links
- Server repo: https://github.com/<your-username>/pizzahub-server *(update after pushing)*
- Live site: *(add Vercel URL after deployment)*

## Manual setup remaining
Deploy server (Render) → deploy client (Vercel) → set env vars on both → register Stripe webhook → promote your admin in MongoDB (`user` collection → set `role: "admin"`) → update the live-link placeholders in both READMEs → submit admin email/password + both repo links.
