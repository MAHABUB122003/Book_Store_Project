const express = require('express');
const { createAOrder, getOrderByEmail, getAllOrders, getSingleOrder, updateOrderStatus, deleteOrder } = require('./order.controller');
const verifyAdminToken = require('../middleware/verifyAdminToken');

const router = express.Router();

// create order endpoint
router.post("/", createAOrder);

// get orders by user email
router.get("/email/:email", getOrderByEmail);

// admin routes
router.get("/", verifyAdminToken, getAllOrders);
router.get("/single/:id", verifyAdminToken, getSingleOrder);
router.put("/update-status/:id", verifyAdminToken, updateOrderStatus);
router.delete("/:id", verifyAdminToken, deleteOrder);

module.exports = router;
