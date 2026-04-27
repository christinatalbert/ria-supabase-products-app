# Closet Edit – Fashion Store App

## Overview
Closet Edit is a full-stack fashion store web application built using React and Supabase. The application allows users to browse a curated collection of clothing items, while also providing an administrative interface for managing inventory.

The app demonstrates how a frontend interface connects to a backend service to handle authentication, database operations, and real-time data updates.

---

## Features

- User authentication (Sign in / Logout using Supabase)
- Multi-page layout (Home, Shop, Account, Admin)
- View products from a live database
- Display product details (name, description, category, price, stock)
- Add items to a cart (UI functionality)
- Add new products (Admin)
- Restock inventory (Admin)
- Delete products (Admin)
- Image support for selected products

---

## Application Structure

The application is divided into four main views:

### Home
Landing page that introduces the application and allows users to navigate to the shop or sign in.

### Shop
Displays all products from the database in a grid layout. Each product includes key details and allows users to add items to a cart.

### Account
Shows authenticated user information, including email and user ID.

### Admin
Provides inventory management functionality. Administrators can:
- Add new products
- Update stock quantities
- Remove products from the database

---

## Technologies Used

- React (Frontend)
- Supabase (Backend, Database, Authentication)
- JavaScript
- CSS

---

## Data & Backend Integration

Product data is stored in a Supabase database and accessed through API calls. The application performs the following operations:

- Fetch product data from the database
- Insert new product records
- Update product stock values
- Delete product records

Authentication is handled through Supabase, allowing users to securely log in and access protected views.

---

## Author

Christina Talbert