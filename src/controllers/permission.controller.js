const Permission = require("../models/Permission");
const Student = require("../models/Student.model");

/**
 * STUDENT → Create permission
 */
exports.createPermission = async (req, res) => {
  try {
    const { reason, fromDate, toDate } = req.body;

    const student = await Student.findOne({
      studentEmail: req.user.email,
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const permission = await Permission.create({
      student: student._id,
      reason,
      fromDate,
      toDate,
      adminStatus: "PENDING",
      parentAcknowledged: false,
    });

    res.status(201).json(permission);
  } catch (err) {
    res.status(500).json({ message: "Failed to create permission" });
  }
};

/**
 * STUDENT → View own permissions
 */
exports.getMyPermissions = async (req, res) => {
  try {
    const student = await Student.findOne({
      studentEmail: req.user.email,
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const permissions = await Permission.find({
      student: student._id,
    }).sort({ createdAt: -1 });

    res.json(permissions);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch permissions" });
  }
};

/**
 * ADMIN → View all permissions
 */
exports.getAllPermissions = async (req, res) => {
  try {
    const permissions = await Permission.find()
      .populate("student")
      .sort({ createdAt: -1 });

    res.json(permissions);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch permissions" });
  }
};

/**
 * ADMIN → Approve / Reject
 */
exports.updatePermissionStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["APPROVED", "REJECTED"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const permission = await Permission.findById(req.params.id);

    if (!permission) {
      return res.status(404).json({ message: "Permission not found" });
    }

    permission.adminStatus = status;
    await permission.save();

    res.json(permission);
  } catch (err) {
    res.status(500).json({ message: "Failed to update status" });
  }
};

/**
 * PARENT → Acknowledge (Seen)
 */
exports.acknowledgePermission = async (req, res) => {
  try {
    const permission = await Permission.findById(req.params.id).populate(
      "student"
    );

    if (!permission) {
      return res.status(404).json({ message: "Permission not found" });
    }

    if (
      !permission.student ||
      permission.student.parentEmail !== req.user.email
    ) {
      return res
        .status(403)
        .json({ message: "Not authorized to acknowledge" });
    }

    permission.parentAcknowledged = true;
    await permission.save();

    res.json(permission);
  } catch (err) {
    res.status(500).json({ message: "Failed to acknowledge" });
  }
};
/**
 * PARENT → View child permissions
 */
exports.getParentPermissions = async (req, res) => {
  try {
    const permissions = await Permission.find()
      .populate("student")
      .sort({ createdAt: -1 });

    // Only return permissions for this parent's child
    const filtered = permissions.filter(
      (p) => p.student?.parentEmail === req.user.email
    );

    res.json(filtered);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch parent permissions",
    });
  }
};

exports.getParentDashboard = async (req, res) => {
  try {
    const permissions = await Permission.find()
      .populate("student");

    const pendingRequests = permissions.filter(
      (p) =>
        p.student?.parentEmail === req.user.email &&
        p.adminStatus === "PENDING"
    ).length;

    res.json({ pendingRequests });
  } catch (err) {
    res.status(500).json({
      message: "Failed to load parent dashboard",
    });
  }
};

