const express = require("express");
const router = express.Router();

const {
  createRoom,
  getAllRooms,
} = require("../controllers/room.controller");

// Create room
router.post("/", createRoom);

// Get all rooms
router.get("/", getAllRooms);

module.exports = router;
