const express = require("express");
const router = express.Router();

const {
  login,
  registerAdmin,
  registerParent,
} = require("../controllers/auth.controller");

/**
 * AUTH ROUTES
 */

// Login (Admin / Student / Parent)
router.post("/login", login);

// Admin registration (protected by secret)
router.post("/register-admin", registerAdmin);

// Parent registration
// router.post("/register-parent", registerParent);

module.exports = router;
