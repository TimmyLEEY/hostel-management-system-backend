const Complaint = require("../models/Complaint");

/**
 * STUDENT: Create a complaint
 */
exports.createComplaint = async (req, res) => {
  try {
    const { title, description } = req.body;

    const complaint = await Complaint.create({
      student: req.user.id,
      title,
      description,
    });

    res.status(201).json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * ADMIN: Get all complaints
 */
exports.getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("student", "name email")
      .sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};  


/**
 * STUDENT: Get own complaints
 */
exports.getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ student: req.user.id })
      .sort({ createdAt: -1 });

    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * ADMIN: Resolve complaint
 */
exports.resolveComplaint = async (req, res) => {
  try {
    const { adminRemark } = req.body;

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    complaint.status = "RESOLVED";
    complaint.adminRemark = adminRemark;

    await complaint.save();

    res.json({ message: "Complaint resolved successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
