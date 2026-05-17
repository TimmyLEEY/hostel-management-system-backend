const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["ADMIN", "STUDENT", "PARENT"],
      required: true,
    },

    // ✅ REQUIRED FOR OUTING PERMISSION FLOW
    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    assignedRoom: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Room",
  default: null
}

  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
