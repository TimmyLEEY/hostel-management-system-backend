const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./src/config/db");
// const authRoutes = require("./src/routes/auth.routes");


dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./src/routes/auth.routes"));
app.use("/api/admin", require("./src/routes/admin.routes"));
app.use("/api/student", require("./src/routes/student.routes"));
app.use("/api/parent", require("./src/routes/parent.routes"));
app.use("/api/rooms", require("./src/routes/room.routes"));
app.use("/api/complaints", require("./src/routes/complaint.routes"));
app.use("/api/permissions", require("./src/routes/permission.routes"));
app.use("/api/notices", require("./src/routes/notice.routes"));
app.use("/api/contacts", require("./src/routes/contact.routes"));
app.use("/uploads", express.static("uploads"));
app.use("/api/admin/students", require("./src/routes/adminStudent.routes"));
app.use("/api/students", require("./src/routes/student.routes"));





const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
