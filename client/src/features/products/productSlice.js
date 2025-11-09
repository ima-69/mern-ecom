import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import apiClient from '../../services/apiClient'

const initialState = {
  items: [],
  status: 'idle',
  error: null,
}

export const fetchProducts = createAsyncThunk('products/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const { data } = await apiClient.get('/products')
    return data.products
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to load products')
  }
})

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  },
})

export default productSlice.reducer

