const Complaint = require("../models/Complaint");
const Permission = require("../models/Permission");

const Room = require("../models/Room.model");
const Student = require("../models/Student.model");

exports.getStudentDashboard = async (req, res) => {
  try {
    const myComplaints = await Complaint.countDocuments({
      student: req.user.id,
    });

    const pendingPermissions = await Permission.countDocuments({
      student: req.user.id,
      adminStatus: "PENDING",
    });

    res.json({
      myComplaints,
      pendingPermissions,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getStudentDashboard = async (req, res) => {
  try {
    const student = await Student.findOne({
      user: req.user.id,
    });

    if (!student) {
      return res.json({
        myComplaints: 0,
        pendingRequests: 0,
      });
    }

    const myComplaints = await Complaint.countDocuments({
      student: req.user.id,
    });

    const pendingPermissions = await Permission.countDocuments({
      student: student._id,   // ✅ FIXED
      adminStatus: "PENDING",
    });

    res.json({
      myComplaints,
      pendingRequests: pendingPermissions,
    });

  } catch (error) {
    console.error("Student dashboard error:", error);
    res.status(500).json({ message: error.message });
  }
};


exports.getMyStudentProfile = async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user.id })
      .populate("room");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// exports.getStudentDashboard = async (req, res) => {
//   try {
//     const student = await Student.findOne({
//       user: req.user.id,
//     });

//     if (!student) {
//       return res.json({
//         myComplaints: 0,
//         pendingRequests: 0,
//       });
//     }

//     const myComplaints = await Complaint.countDocuments({
//       student: student._id,
//     });

//     const pendingPermissions = await Permission.countDocuments({
//       student: studentUser._id,
//       adminStatus: "PENDING",
//     });

//     res.json({
//       myComplaints,
//       pendingRequests: pendingPermissions,
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

exports.assignRoom = async (req, res) => {
  try {
    const { studentId, roomId } = req.body;

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    if (room.occupied >= room.capacity) {
      return res.status(400).json({ message: "Room is full" });
    }

    // Remove old assignment if exists
    if (student.assignedRoom) {
      const oldRoom = await Room.findById(student.assignedRoom);
      if (oldRoom) {
        oldRoom.occupied -= 1;
        await oldRoom.save();
      }
    }

    student.assignedRoom = roomId;
    await student.save();

    room.occupied += 1;
    await room.save();

    res.json({ message: "Room assigned successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};