const Student = require("../models/Student.model");
const Room = require("../models/Room.model");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

/**
 * Create Student + Student Login + Parent Login
 */
// exports.createStudent = async (req, res) => {
//   try {
//     const {
//       name,
//       rollNo,
//       year,
//       course,
//       branch,
//       section,
//       studentPhone,
//       studentEmail,
//       parentName,
//       parentPhone,
//       parentEmail,
//     } = req.body;

//     if (!parentEmail) {
//       return res.status(400).json({
//         message: "Parent email is required",
//       });
//     }

//     /* Create Student */
//     const student = await Student.create({
//       user: user._id,
//       name,
//       rollNo,
//       year,
//       course,
//       branch,
//       section,
//       studentPhone,
//       studentEmail,
//       parentName,
//       parentPhone,
//       parentEmail,
//     });

//     /* Create Student User */
//     const studentUserExists = await User.findOne({
//       email: studentEmail,
//     });

//     if (!studentUserExists) {
//       const studentPassword = await bcrypt.hash(studentPhone, 10);

//       await User.create({
//         name,
//         email: studentEmail,
//         password: studentPassword,
//         role: "STUDENT",
//       });
//     }

//     /* Create Parent User */
//     const parentUserExists = await User.findOne({
//       email: parentEmail,
//     });

//     if (!parentUserExists) {
//       const parentPassword = await bcrypt.hash(parentPhone, 10);

//       await User.create({
//         name: parentName,
//         email: parentEmail,
//         password: parentPassword,
//         role: "PARENT",
//       });
//     }

//     res.status(201).json({
//       message:
//         "Student, Student login, and Parent login created successfully",
//       student,
//     });
//   } catch (error) {
//     res.status(400).json({
//       message: "Failed to create student",
//       error: error.message,
//     });
//   }
// };

exports.createStudent = async (req, res) => {
  try {
    const {
      name,
      rollNo,
      year,
      course,
      branch,
      section,
      studentPhone,
      studentEmail,
      parentName,
      parentPhone,
      parentEmail,
    } = req.body;

    // 🔴 VALIDATION
    if (
      !name ||
      !rollNo ||
      !year ||
      !course ||
      !branch ||
      !studentPhone ||
      !studentEmail ||
      !parentName ||
      !parentPhone ||
      !parentEmail
    ) {
      return res.status(400).json({
        message: "All required fields must be provided",
      });
    }

    // 🔐 password = phone number
    const hashedStudentPassword = await bcrypt.hash(studentPhone, 10);

    // 👤 create student user
    const studentUser = await User.create({
      name,
      email: studentEmail,
      password: hashedStudentPassword,
      role: "STUDENT",
    });

    // 👨‍👩‍👧 create parent user if not exists
    let parentUser = await User.findOne({ email: parentEmail });

    if (!parentUser) {
      const hashedParentPassword = await bcrypt.hash(parentPhone, 10);

      parentUser = await User.create({
        name: parentName,
        email: parentEmail,
        password: hashedParentPassword,
        role: "PARENT",
      });
    }

    // 🎓 create student profile (IMPORTANT FIX HERE)
    const student = await Student.create({
      user: studentUser._id,
      parent: parentUser._id,   // ✅ FIXED FIELD
      name,
      rollNo,
      year,
      course,
      branch,
      section,
      studentPhone,
      studentEmail,
      parentName,
      parentPhone,
      parentEmail,
    });

    return res.status(201).json({
      message: "Student created successfully",
      student,
      loginInfo: {
        studentEmail,
        studentPassword: studentPhone,
        parentEmail,
        parentPassword: parentPhone,
      },
    });
  } catch (error) {
    console.error("CREATE STUDENT ERROR:", error);

    return res.status(400).json({
      message: "Failed to create student",
      error: error.message,
    });
  }
};
/* ================= OTHER CONTROLLERS ================= */

exports.getAllStudents = async (req, res) => {
  const students = await Student.find().populate("room");
  res.json(students);
};

exports.getStudentById = async (req, res) => {
  const student = await Student.findById(req.params.id).populate("room");
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  res.json(student);
};

exports.updateStudent = async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(student);
};

exports.assignRoom = async (req, res) => {
  const { roomId } = req.body;

  const student = await Student.findById(req.params.id);
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  if (student.room) {
    const oldRoom = await Room.findById(student.room);
    if (oldRoom) {
      oldRoom.occupied -= 1;
      await oldRoom.save();
    }
  }

  const newRoom = await Room.findById(roomId);
  if (!newRoom) {
    return res.status(404).json({ message: "Room not found" });
  }

  if (newRoom.occupied >= newRoom.capacity) {
    return res.status(400).json({ message: "Room is full" });
  }

  newRoom.occupied += 1;
  await newRoom.save();

  student.room = roomId;
  await student.save();

  res.json({ message: "Room assigned successfully" });
};
