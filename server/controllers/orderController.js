const Order = require('../models/Order')
const Product = require('../models/Product')
const Cart = require('../models/Cart')
const asyncHandler = require('../utils/asyncHandler')

const createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress, paymentMethod = 'cod' } = req.body

  if (!items?.length) {
    res.status(400)
    throw new Error('Order items are required')
  }

  if (!shippingAddress) {
    res.status(400)
    throw new Error('Shipping address is required')
  }

  const productIds = items.map((item) => item.productId)
  const products = await Product.find({ _id: { $in: productIds } })

  const itemsWithPrice = items.map((item) => {
    const product = products.find((p) => p._id.toString() === item.productId)
    if (!product) {
      throw new Error(`Product not found: ${item.productId}`)
    }
    return {
      product: product._id,
      quantity: item.quantity,
      price: product.price,
    }
  })

  const totalPrice = itemsWithPrice.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const order = await Order.create({
    user: req.user._id,
    items: itemsWithPrice,
    shippingAddress,
    totalPrice,
    paymentMethod,
    status: paymentMethod === 'cod' ? 'pending' : 'paid',
  })

  await Cart.findOneAndDelete({ user: req.user._id })

  res.status(201).json({ message: 'Order created', order })
})

const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 })
  res.json({ orders })
})

const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 })
  res.json({ orders })
})

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
}

