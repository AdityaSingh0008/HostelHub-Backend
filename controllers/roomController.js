const Room = require("../models/Room");

exports.getRooms = async (req, res) => {
  const rooms = await Room.find().sort("-createdAt");
  res.json(rooms);
};

exports.getRoom = async (req, res) => {
  const room = await Room.findById(req.params.id);
  if (!room) return res.status(404).json({ message: "Room not found" });
  res.json(room);
};

exports.createRoom = async (req, res) => {
  try {
    const room = await Room.create(req.body);
    res.status(201).json(room);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateRoom = async (req, res) => {
  const room = await Room.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!room) return res.status(404).json({ message: "Room not found" });
  res.json(room);
};

exports.deleteRoom = async (req, res) => {
  const room = await Room.findByIdAndDelete(req.params.id);
  if (!room) return res.status(404).json({ message: "Room not found" });
  res.json({ message: "Room deleted" });
};

exports.getStats = async (req, res) => {
  const rooms = await Room.find();
  const total = rooms.reduce((sum, r) => sum + r.capacity, 0);
  const occupied = rooms.reduce((sum, r) => sum + r.occupiedBeds, 0);
  res.json({
    totalRooms: rooms.length,
    totalBeds: total,
    occupiedBeds: occupied,
    vacantBeds: total - occupied,
    occupancyRate: total ? Math.round((occupied / total) * 100) : 0,
  });
};
