const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  reason: String,
  receipt: String,          // uploaded receipt filename
  workshopDays: Number,     // 1, 2, 3
  price: Number,            // calculated price based on days
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Registration", registrationSchema);