require("dotenv").config();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/**
 * Utility to generate JWT
 */
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
};

/**
 * ROLE-BASED LOGIN (ALL ROLES FROM USER COLLECTION)
 */
exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ message: "Missing credentials" });
    }

    // ✅ ALWAYS AUTHENTICATE FROM USER COLLECTION
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ ROLE CHECK
    if (user.role !== role) {
      return res.status(403).json({ message: "Role mismatch" });
    }

    // ✅ PASSWORD CHECK
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    res.status(200).json({
      message: "Login successful",
      token: generateToken(user._id, user.role),
      role: user.role,
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);
    res.status(500).json({ message: "Login failed" });
  }
};

/**
 * PARENT REGISTRATION
 */
// exports.registerParent = async (req, res) => {
//   try {
//     const { name, email, password, phone } = req.body;

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const parent = await User.create({
//       name,
//       email,
//       password: hashedPassword,
//       phone,
//       role: "PARENT",
//     });

//     res.status(201).json({
//       message: "Parent registered successfully",
//       token: generateToken(parent._id, "PARENT"),
//     });
//   } catch (error) {
//     console.error("REGISTER PARENT ERROR:", error);
//     res.status(500).json({ message: "Parent registration failed" });
//   }
// };

/**
 * ADMIN REGISTRATION
 */
exports.registerAdmin = async (req, res) => {
  try {
    const { name, email, password, secret } = req.body;

    // 1️⃣ Validate required fields
    if (!name || !email || !password || !secret) {
      return res.status(400).json({ message: "All fields are required" });
    }

    console.log("Env Secret:", process.env.ADMIN_REGISTER_SECRET);
console.log("Submitted Secret:", secret);

    // 2️⃣ Validate secret key
    if (secret !== process.env.ADMIN_REGISTER_SECRET) {
      return res.status(401).json({ message: "Invalid admin secret key" });
    }

    // 3️⃣ Check if email already exists (any role)
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // 4️⃣ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 5️⃣ Force role to ADMIN (never trust frontend)
    const admin = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "ADMIN",
    });

    res.status(201).json({
      message: "Admin registered successfully",
      token: generateToken(admin._id, "ADMIN"),
      role: "ADMIN",
    });

  } catch (error) {
    console.error("REGISTER ADMIN ERROR:", error);
    res.status(500).json({ message: "Admin registration failed" });
  }
};