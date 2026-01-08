const mongoose = require("mongoose");

const rideSchema = new mongoose.Schema({
  riderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  pickup: String,
  drop: String,
  rideType: String,
  distance: Number,
  fare: Number,

  status: {
    type: String,
    enum: ["REQUESTED", "ASSIGNED", "STARTED", "COMPLETED"],
    default: "REQUESTED"
  },

  driverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null
  },

  // ✅ ADD THIS
  payment: {
    orderId: String,
    paymentId: String,
    signature: String,
    status: {
      type: String,
      enum: ["PENDING", "PAID"],
      default: "PENDING"
    }
  }

}, { timestamps: true });

module.exports = mongoose.model("Ride", rideSchema);
