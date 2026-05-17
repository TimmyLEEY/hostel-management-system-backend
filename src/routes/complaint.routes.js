const router = require("express").Router();
const {
  createComplaint,
  getAllComplaints,
  getMyComplaints,
  resolveComplaint,
} = require("../controllers/complaint.controller");

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

// STUDENT
router.post("/", auth, role("STUDENT"), createComplaint);
router.get("/my", auth, role("STUDENT"), getMyComplaints);

// ADMIN
router.get("/", auth, role("ADMIN"), getAllComplaints);
router.put("/:id/resolve", auth, role("ADMIN"), resolveComplaint);

module.exports = router;
