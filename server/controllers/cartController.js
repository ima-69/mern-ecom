const Cart = require('../models/Cart')
const Product = require('../models/Product')
const asyncHandler = require('../utils/asyncHandler')

const getUserCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product')

  res.json({
    cart: cart || { user: req.user._id, items: [] },
  })
})

const addOrUpdateCartItem = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body

  if (!productId || !quantity) {
    res.status(400)
    throw new Error('Product ID and quantity are required')
  }

  const product = await Product.findById(productId)
  if (!product) {
    res.status(404)
    throw new Error('Product not found')
  }

  let cart = await Cart.findOne({ user: req.user._id })

  if (!cart) {
    cart = await Cart.create({
      user: req.user._id,
      items: [{ product: productId, quantity }],
    })
  } else {
    const existingItemIndex = cart.items.findIndex((item) => item.product.toString() === productId)

    if (existingItemIndex >= 0) {
      cart.items[existingItemIndex].quantity = quantity
    } else {
      cart.items.push({ product: productId, quantity })
    }
    await cart.save()
  }

  await cart.populate('items.product')

  res.json({ message: 'Cart updated', cart })
})

const removeCartItem = asyncHandler(async (req, res) => {
  const { productId } = req.params
  let cart = await Cart.findOne({ user: req.user._id })

  if (!cart) {
    res.status(404)
    throw new Error('Cart not found')
  }

  cart.items = cart.items.filter((item) => item.product.toString() !== productId)
  await cart.save()
  await cart.populate('items.product')

  res.json({ message: 'Item removed', cart })
})

const clearCart = asyncHandler(async (req, res) => {
  await Cart.findOneAndDelete({ user: req.user._id })
  res.json({ message: 'Cart cleared' })
})

module.exports = {
  getUserCart,
  addOrUpdateCartItem,
  removeCartItem,
  clearCart,
}

