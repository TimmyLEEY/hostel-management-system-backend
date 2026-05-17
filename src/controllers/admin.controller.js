// const User = require("../models/User");
// const Room = require("../models/Room.model");
// const Complaint = require("../models/Complaint");
// const Permission = require("../models/Permission");
// const Student = require("../models/Student.model");

// exports.getAdminDashboard = async (req, res) => {
//   try {
//     const totalStudents = await Student.countDocuments();
//     const totalRooms = await Room.countDocuments();
//     const pendingComplaints = await Complaint.countDocuments({ status: "PENDING" });
//     const pendingPermissions = await Permission.countDocuments({
//       parentStatus: "APPROVED",
//       adminStatus: "PENDING",
//     });

//     res.json({
//       totalStudents,
//       totalRooms,
//       pendingComplaints,
//       pendingPermissions,
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };


const User = require("../models/User");
const Room = require("../models/Room.model");
const Complaint = require("../models/Complaint");
const Permission = require("../models/Permission");
const Student = require("../models/Student.model");

// exports.getAdminDashboard = async (req, res) => {
//   try {
//     // Basic totals
//     const totalStudents = await Student.countDocuments();
//     const totalRooms = await Room.countDocuments();

//     const pendingComplaints = await Complaint.countDocuments({
//       status: "PENDING",
//     });

//     const pendingPermissions = await Permission.countDocuments({
//       parentStatus: "APPROVED",
//       adminStatus: "PENDING",
//     });

//     // Complaint analytics
//     const complaintStats = {
//       pending: await Complaint.countDocuments({ status: "PENDING" }),
//       resolved: await Complaint.countDocuments({ status: "RESOLVED" }),
//       rejected: await Complaint.countDocuments({ status: "REJECTED" }),
//     };

//     // Permission analytics
//     const permissionStats = {
//       pending: await Permission.countDocuments({ adminStatus: "PENDING" }),
//       approved: await Permission.countDocuments({ adminStatus: "APPROVED" }),
//       rejected: await Permission.countDocuments({ adminStatus: "REJECTED" }),
//     };

//     // Room analytics
//     const rooms = await Room.find();

//     let totalCapacity = 0;
//     let totalOccupied = 0;

//     rooms.forEach((room) => {
//       totalCapacity += room.capacity;
//       totalOccupied += room.occupied;
//     });

//     const roomStats = {
//       occupied: totalOccupied,
//       available: totalCapacity - totalOccupied,
//     };

//     res.json({
//       totalStudents,
//       totalRooms,
//       pendingComplaints,
//       pendingPermissions,
//       complaintStats,
//       permissionStats,
//       roomStats,
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
exports.getAdminDashboard = async (req, res) => {
  try {
    const range = parseInt(req.query.range) || 0;

    let dateFilter = {};

    if (range > 0) {
      const fromDate = new Date();
      fromDate.setDate(fromDate.getDate() - range);
      dateFilter = { createdAt: { $gte: fromDate } };
    }

    const totalStudents = await Student.countDocuments();
    const totalRooms = await Room.countDocuments();

    const pendingComplaints = await Complaint.countDocuments({
      status: "PENDING",
      ...dateFilter,
    });

    const pendingPermissions = await Permission.countDocuments({
      parentStatus: "APPROVED",
      adminStatus: "PENDING",
      ...dateFilter,
    });

    const complaintStats = {
      pending: await Complaint.countDocuments({ status: "PENDING", ...dateFilter }),
      resolved: await Complaint.countDocuments({ status: "RESOLVED", ...dateFilter }),
      rejected: await Complaint.countDocuments({ status: "REJECTED", ...dateFilter }),
    };

    const permissionStats = {
      pending: await Permission.countDocuments({ adminStatus: "PENDING", ...dateFilter }),
      approved: await Permission.countDocuments({ adminStatus: "APPROVED", ...dateFilter }),
      rejected: await Permission.countDocuments({ adminStatus: "REJECTED", ...dateFilter }),
    };

    const rooms = await Room.find();

    let totalCapacity = 0;
    let totalOccupied = 0;

    rooms.forEach((room) => {
      totalCapacity += room.capacity;
      totalOccupied += room.occupied;
    });

    const roomStats = {
      occupied: totalOccupied,
      available: totalCapacity - totalOccupied,
    };

    res.json({
      totalStudents,
      totalRooms,
      pendingComplaints,
      pendingPermissions,
      complaintStats,
      permissionStats,
      roomStats,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};