const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
require("dotenv").config({ path: __dirname + "/.env" });


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("Mongo Connected"))
  .catch(err => console.log(err));

app.get("/", (req, res) => res.send("Mini Uber API Running"));

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/rides", require("./routes/ride.routes")); // ✅ ONLY ONCE

app.use("/api/payment", require("./routes/payment.routes"));



app.use("/api/admin", require("./routes/admin.routes"));






const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
