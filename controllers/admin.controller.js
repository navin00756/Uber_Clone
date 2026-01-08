const User = require("../models/User");

/**
 * GET ALL USERS
 */
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * GET RIDERS
 */
exports.getRiders = async (req, res) => {
  try {
    const riders = await User.find({ role: "rider" }).select("-password");
    res.json(riders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * GET DRIVERS
 */
exports.getDrivers = async (req, res) => {
  try {
    const drivers = await User.find({ role: "driver" }).select("-password");
    res.json(drivers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
