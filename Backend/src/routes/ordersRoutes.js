const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Customer = require("../models/Customer");

router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.status(200).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const data = req.body;

    const order = new Order({
      item: data.item,
      price: data.price,
      billing: data.billing,
      shipDifferent: data.shipDifferent || false,
      shipAddress: data.shipAddress || {},
      message: data.message || "",
      paymentMethod: data.paymentMethod || "cod",
      cardDetails: data.cardDetails || {},
      totalAmount: data.totalAmount || data.price || 0,
      status: "Pending",
      customerId: data.customerId, 
    });

    await order.save();

    if (data.customerId) {
      await Customer.findByIdAndUpdate(data.customerId, { $inc: { orders: 1 } });
    }

    res.status(201).json({ message: "Order placed successfully!", order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.status(200).json({ message: "Order updated successfully", order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.customerId) {
      await Customer.findByIdAndUpdate(order.customerId, { $inc: { orders: -1 } });
    }

    res.status(200).json({ message: "Order deleted successfully", order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
