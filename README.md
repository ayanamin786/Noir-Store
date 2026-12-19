# NOIR — Premium Storefront

A responsive guest-shopping storefront built with Next.js 15 App Router, JavaScript, Tailwind CSS, FakeStore API, Context API, LocalStorage and a Stripe Payment Link.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm
- A Stripe account in test mode for payment testing

## Run locally
1. Extract the ZIP and open the project directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Optionally copy `.env.example` to `.env.local` to override the Stripe Payment Link.
4. `NEXT_PUBLIC_STRIPE_PAYMENT_LINK` must be a public Stripe Payment Link URL. The supplied test link is used by default.
5. Start the app:
   ```bash
   npm run dev
   ```
6. Visit http://localhost:3000.
7. Check the code with `npm run lint` and verify a production build with `npm run build`.

The store catalog is loaded live from https://fakestoreapi.com. Cart and wishlist data persist in the browser's LocalStorage.

## Stripe Payment Link
- Checkout redirects to the configured Payment Link and prefills the customer's email.
- This is a fixed-amount link: it cannot receive the cart's items, quantities, or calculated total through URL parameters. The amount charged is whatever is configured for the link in Stripe. Customers must verify the amount before paying.
- For local test payments, use Stripe's test card `4242 4242 4242 4242`, a future expiry date, any CVC and any postal code.
- To return to the store after a successful payment, configure the Payment Link's post-payment redirect URL in Stripe Dashboard as `https://your-domain.example/success?payment=complete` (replace with your deployed domain). The return URL alone does not verify payment; this app keeps the cart and displays an unverified status.
- No Stripe secret key or webhook secret is required for this fixed-link flow. To charge the exact cart total and verify/clear orders automatically, switch to a server-created Stripe Checkout Session with a Stripe secret key and webhook.

## Pages
- `/` Home
- `/shop` Shop and filters
- `/category/[name]` Category listing
- `/product/[id]` Product details
- `/wishlist` Wishlist
- `/cart` Cart
- `/checkout` Guest checkout
- `/payment` Payment handoff / configuration guidance
- `/success?payment=complete` Payment Link return (not verified by the app)
- Custom not-found page

## Notes
- FakeStore API is a demo catalog and its prices are treated as USD.
- Shipping is a flat $8.00, waived for orders of $100 or more.
- Stripe Payment Link payments are not verified or recorded by this app; no order database is used.
- Product images are served from FakeStore API URLs. An internet connection is required to load the catalog.
