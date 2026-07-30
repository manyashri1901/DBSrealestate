# DBS Real Estate 🏠

**Property Listing & Search Platform**

A full-stack real estate application that lets users list, search, and manage properties. Built to explore how buyers actually narrow down options — the filtering and search flow is designed around the decisions a buyer makes, not just the fields in the database.

## ✨ Features

- Secure user authentication
- Create, edit, and delete property listings
- Property search with filtering
- Listing detail views with images
- User account management
- Responsive interface across devices

## 🏗️ Tech Stack

**Frontend**
- React.js
- CSS

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- MongoDB

**Security**
- JWT authentication
- Password hashing
- Protected API routes

## 📂 Project Structure

```
DBSrealestate
│
├── client        # React frontend
├── server        # Express backend
└── README.md
```

## 🚀 Getting Started

**Prerequisites:** Node.js and a MongoDB instance (local or Atlas).

```bash
# clone the repository
git clone https://github.com/manyashri1901/DBSrealestate.git
cd DBSrealestate

# install backend dependencies
cd server
npm install

# install frontend dependencies
cd ../client
npm install
```

Create a `.env` file in the `server` directory:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Run the app:

```bash
# start the backend
cd server && npm start

# start the frontend (in a second terminal)
cd client && npm start
```

## 🎯 Goal

Build a complete property marketplace that handles the full listing lifecycle — from creation through search and discovery — with secure authentication and a clean, scalable backend.

## Author

Manya Shrivastava
