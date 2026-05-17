const express = require("express");
const router = express.Router();

const {
  createPermission,
  getMyPermissions,
  getAllPermissions,
  updatePermissionStatus,
  acknowledgePermission,
  getParentPermissions,
  getParentDashboard,
} = require("../controllers/permission.controller");

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

/**
 * STUDENT
 */
router.post("/", auth, role(["STUDENT"]), createPermission);
router.get("/my", auth, role(["STUDENT"]), getMyPermissions);

/**
 * ADMIN
 */
router.get("/", auth, role(["ADMIN"]), getAllPermissions);
router.put("/:id/status", auth, role(["ADMIN"]), updatePermissionStatus);

/**
 * PARENT
 */
router.put(
  "/:id/acknowledge",
  auth,
  role(["PARENT"]),
  acknowledgePermission
);
router.get(
  "/parent",
  auth,
  role(["PARENT"]),
  getParentPermissions
);
router.get(
  "/parent/dashboard",
  auth,
  role(["PARENT"]),
  getParentDashboard
);

module.exports = router;
