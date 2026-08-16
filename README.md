# ReadVerse — Premium Online Book Store

![ReadVerse](https://github.com/MAHABUB122003/Book_Store_Project/blob/main/frontend/src/assets/book.png)

A fully-featured full-stack **MERN** (MongoDB, Express, React, Node.js) online book store, rebuilt with a professional **Warm Amber + Deep Navy** design system. Includes a customer storefront, a real admin dashboard with live statistics and charts, and a seeded catalog of **76 books** across six categories.

## ✨ Features

### Customer Storefront
- 📚 **76-book catalog** in 6 categories: Business, Fiction, Horror, Adventure, Technology & Islamic
- 🔍 **Live search** — search from the navbar or the books page (title, description, author, category)
- 🏷️ **Category filters** and **sorting** (featured, price low→high / high→low, newest, title A→Z)
- 📖 **Book detail pages** with related-book recommendations
- 🛒 **Shopping cart** with quantity controls and live order summary
- 💳 **Checkout flow** with shipping details and order summary
- 📦 **Order tracking** with status badges (Pending → Processing → Shipped → Delivered / Cancelled)
- 🔐 **Firebase authentication** (Google / email) + personal user dashboard

### Admin Panel
- 📊 **Dashboard** with real statistics: total revenue, orders, customers & books
- 📈 **Monthly revenue chart** (Chart.js) with order status breakdown
- 📚 **Manage books** — add, edit (with image preview), and delete; image search
- 📦 **Manage orders** — view, filter by status, update status, delete
- 👥 **Manage customers** — search, view, and delete customer accounts

## 🛠️ Tech Stack

**Frontend** (`frontend/`)
- React 18 + Vite
- Tailwind CSS (custom Warm Amber + Deep Navy theme)
- Redux Toolkit + RTK Query
- React Router v6
- Swiper (carousels), Chart.js (admin charts)
- Firebase Authentication
- Axios, React Hook Form, SweetAlert2
- Google Fonts: **Playfair Display** + **Montserrat**

**Backend** (`backend/`)
- Node.js + Express
- Mongoose (MongoDB / MongoDB Atlas)
- JWT authentication + bcrypt password hashing
- CORS, dotenv

## 🚀 Getting Started

> Requirements: **Node.js 18+** and a **MongoDB** database (local or [MongoDB Atlas](https://cloud.mongodb.com)).

### 1. Clone & install dependencies

```bash
git clone https://github.com/MAHABUB122003/Book_Store_Project.git
cd Book_Store_Project
```

```bash
# Frontend
cd frontend
npm install
```

```bash
# Backend
cd backend
npm install
```

### 2. Configure the environment

**Frontend** — create `.env` in `frontend/` with your Firebase web app config:

```env
VITE_API_KEY="your-firebase-api-key"
VITE_Auth_Domain="your-project.firebaseapp.com"
VITE_PROJECT_ID="your-project-id"
VITE_STORAGE_BUCKET="your-project.appspot.com"
VITE_MESSAGING_SENDERID="your-sender-id"
VITE_APPID="1:your-app-id:web:your-hash"
```

> Firebase project settings → Your apps → Web app → copy the config.

**Backend** — create `.env` in `backend/`:

```env
# MongoDB connection string (SRV or direct — the direct form works when
# your machine can't resolve Atlas SRV DNS records)
DB_URL = mongodb+srv://<user>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

# Secret used to sign admin/user JWTs
JWT_SECRET_KEY = 'a-long-random-secret-string'

# Admin panel credentials (used by the admin login, takes priority over a DB admin user)
ADMIN_USERNAME = admin
ADMIN_PASSWORD = admin123
```

### 3. Seed the book catalog (optional)

Populate the database with the full 76-book catalog:

```bash
cd backend
node scripts/seed-books.js
```

Safe to re-run — existing titles are skipped.

### 4. Run the app

```bash
# Terminal 1 — Backend (http://localhost:5000)
cd backend
npm run start:dev

# Terminal 2 — Frontend (http://localhost:5173)
cd frontend
npm run dev
```

Open **http://localhost:5173** in your browser.

## 🔐 Admin Panel

1. Open **http://localhost:5173/admin**
2. Sign in with the credentials defined in `backend/.env`:

| Field    | Default value |
| -------- | ------------- |
| Username | `admin`       |
| Password | `admin123`    |

> Change the values in `backend/.env` (`ADMIN_USERNAME` / `ADMIN_PASSWORD`) and restart the backend.

To create/update an admin **inside MongoDB** instead, use the helper script:

```bash
cd backend
node scripts/reset-admin.js                    # list existing admins
node scripts/reset-admin.js admin secret123    # create/update an admin
```

## 🧩 Scripts

| Script                              | Purpose                                            |
| ----------------------------------- | -------------------------------------------------- |
| `backend/scripts/seed-books.js`     | Seed the full 76-book catalog (idempotent)         |
| `backend/scripts/reset-admin.js`    | List, create, or update an admin user in MongoDB   |

## 📁 Project Structure

```
Book_Store_Project/
├── frontend/
│   ├── public/
│   │   └── books.json              # sample catalog data
│   └── src/
│       ├── assets/                 # book covers, banner, news images
│       ├── components/             # Navbar, Footer, Login, Loading, ...
│       ├── context/                # AuthContext (Firebase → backend sync)
│       ├── firebase/               # Firebase config
│       ├── pages/
│       │   ├── home/               # Banner, TopSellers, Recommened, News
│       │   ├── books/              # AllBooks, SingleBook, Cart, Checkout, Orders
│       │   └── dashboard/          # Admin + user dashboards
│       ├── redux/features/         # booksApi, ordersApi, usersApi, cartSlice
│       ├── routers/                # app routes + route guards
│       └── utils/                  # baseURL, getImgUrl
└── backend/
    ├── scripts/                    # seed-books.js, reset-admin.js
    └── src/
        ├── books/                  # Book model, controller, routes
        ├── orders/                 # Order model, controller, routes
        ├── users/                  # User model, routes (auth, customers)
        ├── stats/                  # admin dashboard stats routes
        └── middleware/             # verifyAdminToken
```

## 🔌 API Overview

| Method | Endpoint                     | Description                          |
| ------ | ---------------------------- | ------------------------------------ |
| GET    | `/api/books`                 | List all books                       |
| GET    | `/api/books/:id`             | Get a single book                    |
| POST   | `/api/books`                 | Add a book (admin)                   |
| PUT    | `/api/books/:id`             | Update a book (admin)                |
| DELETE | `/api/books/:id`             | Delete a book (admin)                |
| POST   | `/api/auth/admin`            | Admin login (JWT)                    |
| POST   | `/api/auth/register`         | Register/upsert a customer           |
| GET    | `/api/auth/customers`        | List customers (admin)               |
| DELETE | `/api/auth/customers/:id`    | Delete a customer (admin)            |
| POST   | `/api/orders/create-order`   | Create an order                      |
| GET    | `/api/orders/email/:email`   | Get orders for a user                |
| GET    | `/api/orders/:id`            | Get a single order (admin)           |
| GET    | `/api/orders`                | List all orders (admin)              |
| PATCH  | `/api/orders/:id`            | Update order status (admin)          |
| DELETE | `/api/orders/:id`            | Delete an order (admin)              |
| GET    | `/api/admin/stats`           | Dashboard statistics (admin)         |

## 🎨 Design System

- **Primary** `#F59E0B` (warm amber) · **Secondary** `#0B1229` (deep navy) · **Accent** `#FF5841` · **Cream** `#FAF6F0`
- Headings: *Playfair Display* · Body: *Montserrat*

## 📄 License

This project is for learning/demo purposes.
