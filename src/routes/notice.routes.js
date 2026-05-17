const express = require("express");
const router = express.Router();

const {
  createNotice,
  getNotices,
  deleteNotice,
} = require("../controllers/notice.controller");

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

// Admin
router.post("/", auth, role("ADMIN"), createNotice);
router.delete("/:id", auth, role("ADMIN"), deleteNotice);

// All logged-in users
router.get("/", auth, getNotices);

module.exports = router;
