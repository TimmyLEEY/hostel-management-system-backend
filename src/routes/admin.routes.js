const router = require("express").Router();
const { getAdminDashboard } = require("../controllers/admin.controller");

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

router.get("/dashboard", auth, role("ADMIN"), getAdminDashboard);

module.exports = router;
