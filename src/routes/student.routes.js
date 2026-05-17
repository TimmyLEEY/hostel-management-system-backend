const router = require("express").Router();
const { getStudentDashboard } = require("../controllers/student.controller");
const { getMyStudentProfile } = require("../controllers/student.controller");
const { getAllStudents,
  createStudent, assignRoom } = require("../controllers/student.controller");


const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

router.get("/dashboard", auth, role("STUDENT"), getStudentDashboard);
router.post("/assign-room", auth, role("ADMIN"), assignRoom);
router.get("/me", auth, role("STUDENT"), getMyStudentProfile);
// router.post("/", auth, role("ADMIN"), createStudent);
// router.get("/students", auth, role("ADMIN"), getAllStudents);

module.exports = router;
