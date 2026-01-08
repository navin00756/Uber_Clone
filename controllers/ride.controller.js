const router = require("express").Router();
const Ride = require("../models/Ride");

/**
 * BOOK RIDE (RIDER)
 */
router.post("/book", async (req, res) => {
  try {
    const ride = await Ride.create(req.body);
    res.status(201).json({ message: "Ride Created", data: ride });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * GET ALL REQUESTED RIDES (DRIVER)
 */
router.get("/requested", async (req, res) => {
  const rides = await Ride.find({ status: "REQUESTED" });
  res.json({ data: rides });
});

/**
 * DRIVER ACCEPTS RIDE
 */
router.post("/assign/:rideId", async (req, res) => {
  const ride = await Ride.findByIdAndUpdate(
    req.params.rideId,
    { status: "ASSIGNED", driverId: req.body.driverId },
    { new: true }
  );

  res.json({ message: "Ride Assigned", data: ride });
});

/**
 * DRIVER STARTS RIDE
 */
router.post("/assign/:rideId", async (req, res) => {
  try {
    const { rideId } = req.params;
    const driverId = req.body?.driverId || null;

    if (!driverId) {
      return res.status(400).json({ message: "driverId is required" });
    }

    const ride = await Ride.findByIdAndUpdate(
      rideId,
      { status: "ASSIGNED", driverId },
      { new: true }
    );

    res.json({ message: "Ride Assigned", data: ride });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * DRIVER COMPLETES RIDE
 */
router.post("/start/:rideId", async (req, res) => {
  const ride = await Ride.findByIdAndUpdate(
    req.params.rideId,
    { status: "STARTED" },
    { new: true }
  );
  res.json({ message: "Ride Started", data: ride });
});

router.post("/complete/:rideId", async (req, res) => {
  const ride = await Ride.findByIdAndUpdate(
    req.params.rideId,
    { status: "COMPLETED" },
    { new: true }
  );
  res.json({ message: "Ride Completed", data: ride });
});


module.exports = router;
