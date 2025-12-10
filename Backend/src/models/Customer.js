const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: String,
  phone: String,
  status: { type: String, default: "Active" },
  since: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Customer", customerSchema);
