const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: { type: String, required: true, trim: true },

    rollNo: { type: String, required: true, unique: true, trim: true },

    year: { type: Number, required: true, min: 1, max: 4 },

    course: { type: String, required: true, trim: true },

    branch: { type: String, required: true, trim: true },

    section: { type: String, trim: true },

    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      default: null,
    },

    studentPhone: { type: String, required: true },

    studentEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    parentName: { type: String, required: true, trim: true },

    parentPhone: { type: String, required: true },

    parentEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    localContactName: { type: String, trim: true },
    localContactRelation: { type: String, trim: true },
    localContactPhone: { type: String, trim: true },

    photo: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);