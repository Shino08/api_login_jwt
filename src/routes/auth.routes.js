// src/routes/auth.routes.js
import express from "express"
import { login, register, getProfile, requestPasswordReset, resetPassword } from "../controllers/auth.controller.js"
import { protect, admin } from "../middleware/auth.middleware.js"

const router = express.Router()

// Public routes
router.post("/login", login)

// Protected routes
router.get("/profile", protect, getProfile)

// Admin routes
router.post("/password", protect, admin, register)

router.post("/register", protect, admin, register)

router.post('/request-password-reset', requestPasswordReset);

router.post('/reset-password', resetPassword);


export default router
