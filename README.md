# E-commerce Store

This is a simple e-commerce web app I built for my Next.js assignment. It's basically a product catalog where you can browse items, view details, and manage products through an admin panel. I wanted to try out different rendering methods in Next.js, so each page uses a different strategy.

## 🚀 Live Demo

**[View Live Site](https://ecommerce-mvp-silk.vercel.app/)**

- Admin Panel: https://ecommerce-mvp-silk.vercel.app/admin (password: `changeme`)
- GitHub Repo: https://github.com/SHRESHTHBEHAL/ecommerce-mvp

## What It Does

The app has a homepage that shows all products with a search bar, individual product pages that update periodically, a dashboard with some stats, and an admin section where you can add or edit products. All the data is stored in a JSON file, which keeps things simple without needing a database.

## Rendering Methods

- **Homepage (/)** - Static generation (SSG). Built once at compile time, super fast.
- **Product pages (/products/[slug])** - Incremental static regeneration (ISR). Rebuilds every 60 seconds automatically, with on-demand revalidation after updates.
- **Dashboard (/dashboard)** - Server-side rendering (SSR). Fresh data on every page load.
- **Admin (/admin)** - Client-side rendering (CSR). Everything loads in the browser, with password protection.
- **Recommendations (/recommendations)** - App Router with Server Components. Shows top 3 products using the new Next.js App Router.

## How to Run

First, install dependencies:
```bash
npm install
```

Copy the environment file and set your admin key:
```bash
cp .env.example .env
```

Then start the dev server:
```bash
npm run dev
```

Visit http://localhost:3000 and you should see the homepage.

## Running Tests

I added some basic Jest tests for the API routes:

```bash
npm run test        # Run tests in watch mode
npm run test:ci     # Run tests once (for CI/CD)
```

## API Routes

I created a few API endpoints to handle CRUD operations:

- `GET /api/products` - Returns all products
- `GET /api/products/[slug]` - Get a specific product by slug
- `POST /api/products` - Create a new product (needs admin key)
- `PUT /api/products/[slug]` - Update a product (needs admin key, triggers ISR revalidation)
- `POST /api/revalidate` - Manually trigger ISR revalidation (needs admin key)

Protected routes need an `x-admin-key` header matching your .env value. The admin panel now has a login screen and automatically uses the correct key after authentication.

## Bonus Features

This project includes several bonus features:
- ✅ Full TypeScript support with strict typing
- ✅ Deploy-ready for Vercel with proper environment variables
- ✅ ISR on-demand revalidation automatically triggered on product updates
- ✅ Unit tests with Jest for API routes
- ✅ App Router page (/recommendations) using React Server Components
- ✅ Simple admin authentication with password gate

## Tech Stack

- Next.js 14 (Pages Router + App Router)
- TypeScript
- React
- CSS (just vanilla, no frameworks)
- File-based storage (JSON)
- Jest for testing

## Notes

The admin key is stored in `.env` and defaults to "changeme". You should change it if you deploy this anywhere. The admin panel now has a simple authentication screen - just enter the admin key to access the management interface.

The app doesn't have a real database - it just reads and writes to `data/products.json`, which works fine for a demo but obviously wouldn't scale for production.

When you update a product through the admin panel, the system automatically revalidates the corresponding product page, so the ISR cache stays fresh without waiting for the 60-second window.

---

