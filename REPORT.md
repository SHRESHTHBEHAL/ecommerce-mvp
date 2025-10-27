# Project Report: Next.js E-commerce Application

**Name:** Shreshth Behal  
**Date:** October 27, 2025  
**Project:** E-commerce Web Application with Multiple Rendering Strategies

---

## Overview

For this assignment, I built a simple e-commerce store using Next.js to explore different rendering methods. The goal was to understand when to use static generation, server-side rendering, incremental regeneration, and client-side rendering in a real application. The app lets you browse products, view details, check inventory stats, and manage products through an admin panel.

## Technical Implementation

### Rendering Strategy Decisions

I used four different rendering methods across the app, and here's why I chose each one:

**Homepage - Static Site Generation (SSG)**  
The homepage shows all products in a grid with a search bar. I used `getStaticProps` to pre-render this at build time because the product list doesn't change that often. This makes the initial load really fast since the HTML is already generated. The search functionality happens client-side, so users can filter products without hitting the server again.

**Product Pages - Incremental Static Regeneration (ISR)**  
Each product has its own page at `/products/[slug]`. I used ISR with a 60-second revalidate period because these pages should be fast like static pages, but also need to show updated info if someone changes a product's price or stock. With ISR, the pages are static most of the time, but Next.js rebuilds them in the background every minute if there's traffic. I also added a manual revalidate endpoint so admins can force an update immediately.

**Dashboard - Server-Side Rendering (SSR)**  
The dashboard shows real-time statistics like total inventory value and product counts. I used `getServerSideProps` here because the data needs to be fresh every time you load the page. It calculates stats on the fly, so if you add a product in the admin panel, you'll see it reflected immediately when you refresh the dashboard.

**Admin Panel - Client-Side Rendering (CSR)**  
The admin page is fully client-side rendered. It fetches products using the browser's fetch API and has forms to create or edit items. I went with CSR here because it's interactive and state-heavy - you're filling out forms, getting instant feedback, and making multiple API calls. It didn't make sense to render this server-side.

I also added a simple authentication layer where you need to enter the admin key before accessing the management features. This makes it slightly more secure than just having it open to anyone.

**Recommendations Page - App Router with Server Components**  
As a bonus, I added a recommendations page using the new Next.js App Router. It's a React Server Component that reads the product data directly on the server and shows the top 3 products. This was a good way to learn about the new app directory structure alongside the traditional pages router.

### Data Flow

The app uses a simple JSON file (`data/products.json`) as the database. It's not production-ready, but it works well for this assignment and keeps things straightforward.

When you visit the homepage, `getStaticProps` reads the JSON file during build and passes the products as props. For the dashboard, `getServerSideProps` reads the file on every request and calculates statistics. The admin panel fetches from `/api/products` after the page loads.

All the API routes use Node's `fs/promises` to read and write the JSON file. Creating or updating a product modifies the file directly. I added authentication through an `x-admin-key` header that gets checked against the environment variable.

## Challenges and Solutions

**1. ISR Not Updating After Product Changes**  
At first, when I updated a product in the admin panel, the product page wouldn't show the new data even after 60 seconds. I realized that ISR only rebuilds pages when they get traffic. So I added the `/api/revalidate` endpoint that lets you manually trigger a rebuild. 

Then I went a step further and made it automatic - now when you update a product via PUT, the API route automatically calls `res.revalidate()` for that specific product's page. This way the cache gets cleared immediately without needing to manually call the revalidate endpoint.

**2. Admin Panel Unauthorized Errors**  
Initially, the admin panel kept getting 401 Unauthorized errors when trying to create or update products. The problem was that the admin key input field wasn't actually being sent in the API requests. I fixed this by using `process.env.NEXT_PUBLIC_ADMIN_KEY` to automatically include the key in fetch headers, and added a login screen so users authenticate once before using any admin features.

**3. Mixing Pages Router and App Router**  
Adding the App Router page was tricky because I already had a `pages` directory. Next.js 13+ supports both, but you need to be careful about routing conflicts. I created the `/app/recommendations` route which works alongside the pages router routes. The main challenge was making sure the CSS was imported correctly in the app layout since it uses a different structure.

## What I Learned

This project really helped me understand when to use each rendering method. Before this, I thought SSR was always better because it's "dynamic," but now I see that static generation is way faster and works for most content. ISR is pretty cool - it's like the best of both worlds. The automatic revalidation after updates makes it feel almost real-time while keeping the performance benefits of static pages.

I also got more comfortable with TypeScript. Defining interfaces for products and API responses made the code less error-prone, especially when passing data between components.

Learning about the App Router and Server Components was eye-opening. The new paradigm feels different from the pages router, but I can see why it's useful for certain types of pages. Server Components let you do data fetching right in the component without needing getServerSideProps, which is pretty convenient.

Adding Jest tests taught me the importance of testing API endpoints. Even basic tests caught a few edge cases I hadn't considered, like what happens when you try to create a product without authentication.

The file-based database was limiting, and I can see why you'd want PostgreSQL or MongoDB for anything real. But for learning the Next.js concepts, keeping it simple helped me focus on the framework rather than database setup.

If I had more time, I'd add proper authentication (maybe NextAuth), use a real database, and expand the test coverage. The styling is pretty basic too - I just wrote plain CSS, but something like Tailwind would've been faster.

## Conclusion

Overall, I'm happy with how this turned out. The app demonstrates all the rendering methods, the API works smoothly with automatic revalidation, and everything is organized cleanly. I learned a lot about Next.js's data fetching strategies and when to apply each one. The assignment gave me a good foundation for building more complex apps in the future.

The bonus features (TypeScript, tests, App Router, auth) made the project feel more complete and taught me about real-world considerations beyond just getting something to work. I now understand why these things matter in production applications.
