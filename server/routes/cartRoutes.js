const express = require('express')
const {
  getUserCart,
  addOrUpdateCartItem,
  removeCartItem,
  clearCart,
} = require('../controllers/cartController')
const { protect } = require('../middlewares/authMiddleware')

const router = express.Router()

router.get('/', protect, getUserCart)
router.post('/', protect, addOrUpdateCartItem)
router.delete('/clear', protect, clearCart)
router.delete('/:productId', protect, removeCartItem)

module.exports = router

