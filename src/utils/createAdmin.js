const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("../models/User");

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const adminExists = await User.findOne({ email: "admin@email.com" });

  if (adminExists) {
    console.log("Admin already exists");
    process.exit();
  }

  await User.create({
    name: "Admin",
    email: "admin@email.com",
    password: "admin123",
    role: "ADMIN"
  });

  console.log("Admin created successfully");
  process.exit();
});
