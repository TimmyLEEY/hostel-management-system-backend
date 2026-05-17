const router = require("express").Router();
const { getParentDashboard } = require("../controllers/parent.controller");

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

router.get("/dashboard", auth, role("PARENT"), getParentDashboard);

module.exports = router;
