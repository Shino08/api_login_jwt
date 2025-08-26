// src/index.js
import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import { connectDB } from "./db.js"
import authRoutes from "./routes/auth.routes.js"
import userRoutes from "./routes/user.routes.js"
import roleRoutes from "./routes/role.routes.js"

// Load environment variables
dotenv.config()

// Initialize express app
const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/roles", roleRoutes)

// Root route
app.get("/", (req, res) => {
  res.send("API is running...")
})

// Documentation route
app.get("/api/docs", (req, res) => {
  res.json({
    message: "API Documentation",
    endpoints: {
      auth: {
        login: "POST /api/auth/login - Login user and get token",
        register: "POST /api/auth/register - Register new user (Admin only)",
        profile: "GET /api/auth/profile - Get current user profile",
      },
      users: {
        getAll: "GET /api/users - Get all users (Admin only)",
        getById: "GET /api/users/:id - Get user by ID (Admin only)",
        create: "POST /api/users - Create a new user (Admin only)",
        update: "PUT /api/users/:id - Update user (Admin only)",
        delete: "DELETE /api/users/:id - Delete user (Admin only)",
      },
      roles: {
        getAll: "GET /api/roles - Get all roles (Admin only)",
        getById: "GET /api/roles/:id - Get role by ID (Admin only)",
        create: "POST /api/roles - Create a new role (Admin only)",
        update: "PUT /api/roles/:id - Update role (Admin only)",
        delete: "DELETE /api/roles/:id - Delete role (Admin only)",
      },
    },
  })
})

// Connect to database and start server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.error("Failed to connect to the database:", error)
    process.exit(1)
  })
