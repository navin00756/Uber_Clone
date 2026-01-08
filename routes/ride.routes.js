const express = require("express");
const router = express.Router();
const Ride = require("../models/Ride");

console.log("🔥 ACTIVE ride.routes.js LOADED");

router.post("/book", async (req, res) => {
  const ride = await Ride.create(req.body);
  res.status(201).json({ message: "Ride Created", data: ride });
});

router.get("/requested", async (req, res) => {
  const rides = await Ride.find({ status: "REQUESTED" });
  res.json({ data: rides });
});

router.post("/assign/:rideId", async (req, res) => {
  const { driverId } = req.body;

  if (!driverId) {
    return res.status(400).json({ message: "driverId required" });
  }

  const ride = await Ride.findByIdAndUpdate(
    req.params.rideId,
    { status: "ASSIGNED", driverId },
    { new: true }
  );

  res.json({ message: "Ride Assigned", data: ride });
});

router.post("/start/:rideId", async (req, res) => {
  console.log("🚗 START API HIT");
  const ride = await Ride.findByIdAndUpdate(
    req.params.rideId,
    { status: "STARTED" },
    { new: true }
  );
  res.json({ message: "Ride Started", data: ride });
});

router.post("/complete/:rideId", async (req, res) => {
  console.log("🏁 COMPLETE API HIT");
  const ride = await Ride.findByIdAndUpdate(
    req.params.rideId,
    { status: "COMPLETED" },
    { new: true }
  );
  res.json({ message: "Ride Completed", data: ride });
});

router.get("/driver/:driverId", async (req, res) => {
  const rides = await Ride.find({
    driverId: req.params.driverId,
    status: { $in: ["ASSIGNED", "STARTED"] }
  });

  res.json({ data: rides });
});

// GET SINGLE RIDE (RIDER STATUS)
router.get("/:rideId", async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.rideId);
    res.json({ data: ride });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


module.exports = router;
