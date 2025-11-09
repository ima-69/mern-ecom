const path = require('path')
const express = require('express')
const cookieParser = require('cookie-parser')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config({ path: path.join(__dirname, '.env') })
dotenv.config()

const { connectDB } = require('./config/db')
const { configureCloudinary } = require('./config/cloudinary')
const { notFound, errorHandler } = require('./middlewares/errorMiddleware')

const authRoutes = require('./routes/authRoutes')
const productRoutes = require('./routes/productRoutes')
const cartRoutes = require('./routes/cartRoutes')
const orderRoutes = require('./routes/orderRoutes')

const app = express()

const allowedOrigins = process.env.CLIENT_URL ? [process.env.CLIENT_URL] : ['http://localhost:5173']

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser(process.env.COOKIE_SECRET || 'cookieSecret'))

app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/cart', cartRoutes)
app.use('/api/orders', orderRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'MERN E-Commerce API is running' })
})

app.use(notFound)
app.use(errorHandler)

const startServer = async () => {
  try {
    await connectDB()
    configureCloudinary()

    const port = process.env.PORT || 5000
    app.listen(port, () => {
      console.log(`Server running on port ${port}`)
    })
  } catch (error) {
    console.error('Failed to start server:', error?.message || error)
    process.exit(1)
  }
}

startServer()

