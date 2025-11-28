import { configureStore } from "@reduxjs/toolkit"
import productReducer from "./productSlise"
import cartReducer from "../Cart/cartSlice"

const myStore = configureStore({
    reducer: {
        product: productReducer,
        cart: cartReducer,
    }
})

export default myStore