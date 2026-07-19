# 🛞 TyreFlow — Tyre Inventory Management System

TyreFlow is a full-stack inventory and order management system built for tyre distribution businesses. It handles multi-godown (warehouse) stock tracking, order-to-delivery workflows with automatic stock deduction, and even parses incoming WhatsApp orders — all behind a secure, authenticated dashboard.

## ✨ Features

- 🔐 **Authentication** — Secure login/register system with protected routes across the app
- 🏬 **Godown Management** — Track stock across multiple warehouses/godowns
- 📦 **Product & Inventory Management** — Full CRUD for products with real-time stock levels
- 🧾 **Order Management** — Create, track, and update order status end-to-end
- 🔄 **Auto Stock Deduction** — Stock automatically deducts on order delivery, keeping inventory accurate without manual updates
- 🚚 **Stock Transfer** — Move inventory between godowns with full transaction logging
- 💬 **WhatsApp Order Parser** — Parses incoming WhatsApp messages into structured orders
- 📊 **Custom Dashboard** — Hand-built SVG charts (no charting library) showing stock levels, low-stock alerts, and godown-wise breakdowns
- 
## 🛠️ Tech Stack

**Backend**
- Node.js + Express
- MySQL + Sequelize ORM
- JWT-based authentication

**Frontend**
- React (Vite)
- Tailwind CSS
- Custom SVG data visualizations

## 📌 Key Highlights (for recruiters/reviewers)

- Real business logic: transactional stock deduction on delivery, not just static CRUD
- Multi-godown architecture — models a real distribution business, not a toy schema
- Custom-built dashboard visualizations (SVG) instead of a plug-and-play chart library
- Role-aware, fully authenticated frontend routes
