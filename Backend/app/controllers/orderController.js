const Order = require('../models/orderModel');

// Create new order
let createOrder = async (req, res) => {
  try {
    const { userID, items, totalPrice, details, paymentMethod } = req.body;

    if (!userID || !items?.length) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const newOrder = new Order({
      userID,
      items,
      totalPrice,
      details,
      paymentMethod,
      paymentStatus: paymentMethod === 'COD' ? 'success' : 'pending',
    });

    await newOrder.save();
    res.status(201).json({ message: 'Order created successfully', order: newOrder });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// Get orders of a specific user
let getUserOrders = async (req, res) => {
  try {
    const { userID } = req.params;
    const orders = await Order.find({ userID }).populate('items.product');
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// Get single order
let getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.findById(id).populate('items.product');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// Update order status (e.g., payment success or shipment)
let updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, paymentStatus } = req.body;

    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    if (status) order.status = status;
    if (paymentStatus) order.paymentStatus = paymentStatus;

    await order.save();
    res.status(200).json({ message: 'Order updated successfully', order });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};


module.exports = {createOrder,getUserOrders, getOrderById, updateOrderStatus }