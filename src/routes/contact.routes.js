const express = require("express");
const router = express.Router();

const {
  createContact,
  getContacts,
  deleteContact,
} = require("../controllers/contact.controller");

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

// Admin
router.post("/", auth, role("ADMIN"), createContact);
router.delete("/:id", auth, role("ADMIN"), deleteContact);

// Student & Parent
router.get("/", auth, getContacts);

module.exports = router;
