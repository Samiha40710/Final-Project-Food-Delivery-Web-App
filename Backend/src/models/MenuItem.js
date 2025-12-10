const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mainCategory: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  status: { type: String, default: "Available" },
  img: { type: String },                 
  images: { type: [String], default: [] },
  description: { type: String },        
}, { timestamps: true });

module.exports = mongoose.model("MenuItem", menuItemSchema);
