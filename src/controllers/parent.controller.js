// const Permission = require("../models/Permission");

// exports.getParentDashboard = async (req, res) => {
//   try {
//       const pendingRequests = await Permission.countDocuments({
//         parent: student._id,
//         parentStatus: "PENDING",
//       });

//       res.json({ pendingRequests });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

const Student = require("../models/Student.model");
const Permission = require("../models/Permission");

exports.getParentDashboard = async (req, res) => {
  try {
    // 1️⃣ Find student linked to this parent user
    const student = await Student.findOne({
      parentEmail: req.user.email,   // adjust if you use parentUser instead
    });

    if (!student) {
      return res.json({ pendingRequests: 0 });
    }

    // 2️⃣ Count pending permissions for that student
    const pendingRequests = await Permission.countDocuments({
      student: student._id,
      adminStatus: "PENDING",
    });

    res.json({ pendingRequests });

  } catch (error) {
    console.error("Parent dashboard error:", error);
    res.status(500).json({ message: error.message });
  }
};