# 🛞 TyreFlow — Tyre Inventory Management System

TyreFlow is a full-stack inventory and order management system designed for tyre distributors and warehouse operations. It streamlines inventory management across multiple godowns, automates order-to-delivery workflows with real-time stock updates, and converts WhatsApp order messages into structured orders—all through a secure, role-based dashboard.

## ✨ Features

- 🔐 Secure Authentication — JWT-based login and registration with protected, role-aware routes
- 🚪 Logout Functionality — Secure session termination for enhanced account security
- 🏬 Multi-Godown Management — Manage and monitor inventory across multiple warehouses
- 📦 Product & Inventory Management — Complete CRUD operations with live stock tracking
- 🧾 Order Management — Create, update, and track customer orders throughout their lifecycle
- 🔄 Automatic Stock Deduction — Inventory is automatically updated when an order is marked as delivered
- 🚚 Stock Transfer — Transfer inventory between godowns with complete transaction history
- 💬 WhatsApp Order Parser — Extracts and converts WhatsApp order messages into structured order data
- 🧾 Invoice Generation & Printing — Generate invoices with a dedicated Print button for easy PDF export or printing
- 📊 Custom Analytics Dashboard — Handcrafted SVG-based visualizations displaying inventory levels, low-stock alerts, and godown-wise stock distribution without using third-party chart libraries

# 🛠️ Tech Stack

## Backend

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JWT Authentication

## Frontend

- React (Vite)
- Tailwind CSS
- Custom SVG Data Visualizations

# 📌 Key Highlights

- Built around real-world business workflows rather than simple CRUD operations
- Automatic, transactional stock deduction ensures inventory accuracy upon order delivery
- Supports multi-godown inventory management for distribution-scale businesses
- Custom-built SVG dashboard provides lightweight, interactive analytics without external chart libraries
- Secure authentication with protected and role-aware frontend routes
- Integrated invoice printing with PDF support for seamless order documentation
- Responsive and modern user interface built with React and Tailwind CSS

# 🚀 Getting Started

Follow these steps to run the project locally.

## Install dependencies
npm install

## Start the development server
npm run dev

## 🌐 Local Development URL: http://localhost:5174

«⚡ Powered by Vite with Fast Refresh for a smooth development experience.»
