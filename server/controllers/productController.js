const Product = require('../models/Product')
const asyncHandler = require('../utils/asyncHandler')
const { cloudinary } = require('../config/cloudinary')

const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 })
  res.json({ products })
})

const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)

  if (!product) {
    res.status(404)
    throw new Error('Product not found')
  }

  res.json({ product })
})

const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, category, brand, countInStock, isFeatured } = req.body

  if (!req.file?.path) {
    res.status(400)
    throw new Error('Product image is required')
  }

  const product = await Product.create({
    name,
    description,
    price,
    category,
    brand,
    countInStock,
    isFeatured,
    imageUrl: req.file.path,
    imagePublicId: req.file.filename,
  })

  res.status(201).json({ message: 'Product created', product })
})

const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)

  if (!product) {
    res.status(404)
    throw new Error('Product not found')
  }

  const updates = { ...req.body }

  if (req.file?.path) {
    if (product.imagePublicId) {
      await cloudinary.uploader.destroy(product.imagePublicId)
    }
    updates.imageUrl = req.file.path
    updates.imagePublicId = req.file.filename
  }

  const updatedProduct = await Product.findByIdAndUpdate(product._id, updates, { new: true })

  res.json({ message: 'Product updated', product: updatedProduct })
})

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)

  if (!product) {
    res.status(404)
    throw new Error('Product not found')
  }

  if (product.imagePublicId) {
    await cloudinary.uploader.destroy(product.imagePublicId)
  }

  await product.deleteOne()
  res.json({ message: 'Product removed' })
})

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
}

