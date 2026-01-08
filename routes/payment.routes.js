const router = require("express").Router();
const crypto = require("crypto");
const Ride = require("../models/Ride");

/**
 * DEMO CREATE ORDER
 */
router.post("/create-order/:rideId", async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.rideId);
    if (!ride) {
      return res.status(404).json({ message: "Ride not found" });
    }

    // 🔥 FAKE ORDER
    const orderId = "order_demo_" + Date.now();

    res.json({
      key: "demo_key_123",
      orderId,
      amount: ride.fare * 100,
      currency: "INR"
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * DEMO VERIFY PAYMENT
 */
router.post("/verify", async (req, res) => {
  try {
    const { orderId, paymentId, rideId } = req.body;

    // 🔥 FAKE SIGNATURE
    const signature = crypto
      .createHash("sha256")
      .update(orderId + "|" + paymentId)
      .digest("hex");

    await Ride.findByIdAndUpdate(rideId, {
      status: "COMPLETED",
      payment: {
        orderId,
        paymentId,
        signature,
        status: "PAID",
        mode: "DEMO"
      }
    });

    res.json({
      message: "Demo Payment Successful",
      signature
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
