const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid"); 

const OrderSchema = new mongoose.Schema({
  orderId: { type: String, unique: true, default: () => uuidv4() },
  item: { type: String, required: true },
  price: { type: Number, required: true },
  billing: {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    company: { type: String },
    address: { type: String, required: true },
    country: { type: String, required: true },
    state: { type: String, required: true },
    city: { type: String, required: true },
    zip: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
  },
  shipDifferent: { type: Boolean, default: false },
  shipAddress: {
    firstName: String,
    lastName: String,
    address: String,
    country: String,
    state: String,
    city: String,
    zip: String,
  },
  message: { type: String },
  paymentMethod: { type: String, enum: ["cod","paypal","amazon","card"], default: "cod" },
  cardDetails: {
    cardName: String,
    cardNumber: String,
    expiry: String,
    cvv: String,
  },
  totalAmount: { type: Number, default: 0 },
  status: { type: String, enum: ["Paid","Pending","Cancelled","Refunded"], default: "Pending" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", OrderSchema);
