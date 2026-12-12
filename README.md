# MERN Wishlist App

A full-stack Wishlist Application built using the MERN stack. Users can register, log in, and manage their personal wishlist by adding, editing, viewing, and deleting items.

## 🛠️ Tech Stack

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" />
</p>

## ✨ Features

- User registration and login
- JWT-based authentication
- Secure password hashing with bcrypt
- Protected routes
- Add wishlist items
- Edit wishlist items
- Delete wishlist items
- View personal wishlist
- User-specific wishlist data
- MongoDB database integration
- Seed script for demo data
- Responsive user interface
- REST API architecture

## 📸 Screenshots

### 1. Login Page

![Login Page](./screenshots/login.png)

### 2. Register Page

![Register Page](./screenshots/register.png)

### 3. Wishlist Dashboard

![Wishlist Dashboard](./screenshots/dashboard.png)

### 4. Add Wishlist Item

![Add Wishlist Item](./screenshots/add-item.png)

## 📁 Project Structure

```text
mern-wishlist-app/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/mern-wishlist-app.git
```

### 2. Navigate to the project directory

```bash
cd mern-wishlist-app
```

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/wishlist_app
JWT_SECRET=your_super_secret_jwt_key
```

Replace the MongoDB connection string and JWT secret with your own values.

### 5. Seed the database

Run the seed script from the `server` directory:

```bash
npm run seed
```

This inserts the demo user and sample wishlist data into your database.

### 6. Start the backend server

```bash
npm run dev
```

### 7. Install frontend dependencies

Open a new terminal:

```bash
cd client
npm install
```

### 8. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔐 Demo Credentials

Use the following credentials to explore the application after running the seed script.

| Field    | Value              |
| -------- | ------------------ |
| Email    | `demo@example.com` |
| Password | `Demo123!`         |

## 🔑 Authentication

The application uses JSON Web Tokens (JWT) for authentication.

- Users can register and log in.
- Passwords are hashed using bcrypt.
- Protected API routes require a valid JWT.
- Each user can access and manage their own wishlist items.

## 🔌 API Endpoints

### Authentication

| Method | Endpoint             | Description            |
| ------ | -------------------- | ---------------------- |
| POST   | `/api/auth/register` | Register a new user    |
| POST   | `/api/auth/login`    | Log in a user          |
| GET    | `/api/auth/me`       | Get authenticated user |

### Wishlist

| Method | Endpoint            | Description          |
| ------ | ------------------- | -------------------- |
| GET    | `/api/wishlist`     | Get user's wishlist  |
| POST   | `/api/wishlist`     | Add wishlist item    |
| PUT    | `/api/wishlist/:id` | Update wishlist item |
| DELETE | `/api/wishlist/:id` | Delete wishlist item |

_Wishlist endpoints require authentication._

## 🧪 Seed Script

The project includes a database seed script to populate MongoDB with demo data.

Run:

```bash
npm run seed
```

Demo account:

```text
Email: demo@example.com
Password: Demo123!
```

## 🌱 Future Improvements

- Wishlist sharing
- Product image uploads
- Product price tracking
- Search and filtering
- Wishlist categories
- Dark mode
- Product purchase links
- Email notifications

## 👨‍💻 Author

**Ajinkya Dhatrak**

GitHub: https://github.com/ajinkya029

---

⭐ If you like this project, consider giving it a star!
