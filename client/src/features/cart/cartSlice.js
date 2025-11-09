import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import apiClient from '../../services/apiClient'

const initialState = {
  items: [],
  status: 'idle',
  error: null,
}

export const fetchCart = createAsyncThunk('cart/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await apiClient.get('/cart')
    return data.cart.items || []
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to load cart')
  }
})

export const updateCartItem = createAsyncThunk(
  'cart/updateItem',
  async ({ productId, quantity }, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.post('/cart', { productId, quantity })
      return data.cart.items
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update cart')
    }
  }
)

export const removeCartItem = createAsyncThunk(
  'cart/removeItem',
  async (productId, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.delete(`/cart/${productId}`)
      return data.cart.items
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to remove item')
    }
  }
)

export const clearCart = createAsyncThunk('cart/clear', async (_, { rejectWithValue }) => {
  try {
    await apiClient.delete('/cart/clear')
    return []
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to clear cart')
  }
})

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    resetCartState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.items = action.payload
      })
      .addCase(removeCartItem.fulfilled, (state, action) => {
        state.items = action.payload
      })
      .addCase(clearCart.fulfilled, (state) => {
        state.items = []
      })
  },
})

export const { resetCartState } = cartSlice.actions

export default cartSlice.reducer

