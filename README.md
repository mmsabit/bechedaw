# Bechedaw

## 1. Project Name

**Bechedaw** - a multi-role online marketplace.

## 2. Project Description

Bechedaw connects buyers and sellers in one marketplace. Buyers can browse and search active listings, create and track orders, manage their profiles, use their wishlist, and complete payment. Sellers can create and manage listings, apply for seller approval, and process customer orders. Administrators can monitor orders and listings, approve or reject seller accounts, and manage categories.

The project solves the problem of manually managing an online buy-and-sell process by providing a structured platform for product discovery, seller verification, inventory control, order tracking, payment processing, and AI-assisted shopping.

The project contains two applications:

- **Bechedaw frontend:** A Next.js web application with buyer, seller, and admin dashboards.
- **Bechedaw server:** An Express REST API that stores and manages marketplace data in MongoDB.

## 3. Technology, Packages and Libraries

### Frontend

- Next.js 16.5.3
- React 19.3.1
- React DOM 19.3.1
- TypeScript 5
- Tailwind CSS 4.3.3
- Better Auth 1.7.31
- `@better-auth/mongo-adapter`
- MongoDB JavaScript driver
- React Icons
- React Toastify
- ESLint 10

### Backend

- Node.js
- Express 5.3
- TypeScript
- MongoDB native driver
- `tsx` for development
- `jose` for JWT verification
- CORS
- dotenv
- `sslcommerz-lts` for card payments
- `@google/genai` for the AI shopping assistant

### External Services

- MongoDB - database
- Google OAuth - Google sign-in
- ImgBB - listing and profile image uploads
- Google Gemini - AI recommendations and chat
- SSLCommerz - card payment processing

## 4. APIs Used

### Bechedaw Express REST API

The backend is available at `http://localhost:5000/api/v1`. Main API route groups are:

| Resource | Base URL | Main operations |
| --- | --- | --- |
| Listings | `/api/v1/listing` | Browse, search, create, update, delete, and moderate listings |
| Public listings | `/api/v1/listing/activesell` | Retrieve active marketplace listings |
| Categories | `/api/v1/category` | Create and manage listing categories |
| Orders | `/api/v1/order` | Create, read, and update orders and order status |
| Payments | `/api/v1/payment` | Initiate and verify card payments and payment callbacks |
| Users | `/api/v1/user` | Retrieve registered user data |
| Sellers | `/api/v1/seller` | Retrieve and update seller approval status |
| AI chat | `/api/v1/chat` | Generate responses, stream chat, and manage conversations |

JWT-protected API requests are sent from Next.js server components and server actions using a Better Auth JWT. Public listing and configured payment callback endpoints are exceptions.

### Other APIs

- **Better Auth API:** `/api/auth/*` and `/api/auth/jwks`
- **ImgBB Upload API:** Used through the local `/api/upload` Next.js route
- **Google Gemini API:** Used by the Express AI chat feature
- **SSLCommerz API:** Used for payment initiation and callback handling

## 5. File Structure

The project is split across two sibling folders:

```text
Bechedaw/
|-- bechedaw/                  # Next.js frontend
|   |-- public/
|   |   `-- images/            # Local product and UI images
|   |-- src/
|   |   |-- app/
|   |   |   |-- (auth)/        # Login and signup pages
|   |   |   |-- (dashboard)/   # Buyer, seller, and admin dashboards
|   |   |   |-- (main)/        # Homepage, listings, profile, and payments
|   |   |   `-- api/           # Auth, chat, and image upload route handlers
|   |   |-- components/
|   |   |   |-- auth/
|   |   |   |-- dashboard/
|   |   |   |-- home/
|   |   |   |-- listing/
|   |   |   `-- payment/
|   |   |-- lib/               # Auth, API, types, and dashboard helpers
|   |   `-- proxy.ts           # Route protection and payment callback redirects
|   |-- package.json
|   `-- next.config.ts
|
`-- bechedaw_server/           # Express REST API
    |-- src/
    |   |-- config/            # MongoDB configuration
    |   |-- jwt/               # JWT verification
    |   |-- modules/           # Feature controllers, services, models, and routes
    |   |   |-- chat/
    |   |   |-- listing/
    |   |   |-- listing-cat/
    |   |   |-- order/
    |   |   |-- payment/
    |   |   |-- seller/
    |   |   `-- user/
    |   |-- routes/            # API router registration
    |   |-- app.ts
    |   `-- server.ts
    `-- package.json
```

## 6. How to Set Up the Project Locally

### Requirements

- Node.js 20 or newer
- npm
- A MongoDB Atlas account or a local MongoDB server
- Google OAuth credentials
- A Gemini API key
- An ImgBB API key
- SSLCommerz sandbox credentials, if payment testing is needed

### 1. Clone the repositories

Place both projects as sibling folders:

```bash
git clone <frontend-repository-url> bechedaw
git clone <backend-repository-url> bechedaw_server
```

### 2. Install dependencies

Install packages in both projects:

```bash
cd bechedaw
npm install

cd ../bechedaw_server
npm install
```

### 3. Configure the frontend

Create `bechedaw/.env`:

```env
DB_URI=mongodb://127.0.0.1:27017/bechedaw
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=<a-long-random-secret>
GOOGLE_CLIENT_ID=<google-client-id>
GOOGLE_CLIENT_SECRET=<google-client-secret>
SERVER_URI=http://localhost:5000/api/v1/
IMG_API=<imgbb-api-key>
```

`DB_URI` can also be a MongoDB Atlas connection string. Both applications should use the same database.

### 4. Configure the backend

Create `bechedaw_server/.env`:

```env
DB_URI=mongodb://127.0.0.1:27017/bechedaw
CLIENT_URI=http://localhost:3000
GEMINI_API_KEY=<gemini-api-key>
GEMINI_MODEL=<gemini-model-name>
SSLCOMMERZ_STORE_ID=<sslcommerz-sandbox-store-id>
SSLCOMMERZ_STORE_PASS=<sslcommerz-sandbox-store-password>
SSLCOMMERZ_STORE_IS_LIVE=false
```

`SERVER_URL` is optional. It can override the public base URL used for SSLCommerz IPN callbacks.

### 5. Start MongoDB

Make sure MongoDB is running locally, or verify that the `DB_URI` MongoDB Atlas connection is accessible.

### 6. Start the backend

Open a terminal in `bechedaw_server`:

```bash
npm run dev
```

The Express server runs at `http://localhost:5000`.

### 7. Start the frontend

Open another terminal in `bechedaw`:

```bash
npm run dev
```

Open `http://localhost:3000` in a browser.

### 8. Useful verification commands

From `bechedaw`:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

From `bechedaw_server`:

```bash
npm run typecheck
```

Both applications must remain running during local development because the frontend calls the Express API.
