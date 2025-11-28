import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from 'axios'

const API = "https://690c3a1a6ad3beba00f7bad1.mockapi.io/medicine"

export const getProduct = createAsyncThunk(
    "fetch/product",
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get(API)
            return res.data
        } catch (error) {
            return rejectWithValue(error.message || "Not found")
        }
    }
)

const productSlice = createSlice({
    name: "product",
    initialState: {
        list: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getProduct.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(getProduct.fulfilled, (state, action) => {
                state.list = action.payload
                state.loading = false
            })
            .addCase(getProduct.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
    }
})

export default productSlice.reducer
