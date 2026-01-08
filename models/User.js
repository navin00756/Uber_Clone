const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  name: String,
  email: { type: String, unique: true },
  phone: String,

  password: String,

  role: { type: String, enum:["rider","driver","admin"], default:"rider" },

  isOnline: { type: Boolean, default:false },

  car: {
    model: String,
    number: String
  },

  location: {
    type: {
      type: String,
      enum:["Point"],
      default:"Point"
    },
    coordinates: {
      type:[Number],
      default:[0,0]
    }
  }

},{ timestamps:true });

userSchema.index({ location:"2dsphere" });

module.exports = mongoose.model("User", userSchema);
