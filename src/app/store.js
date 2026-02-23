import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/product/productSlice";
import wishlistReducer from "../features/wishlist/wishlistSlice"
import sliderReducer from "../features/slider/sliderSlice"
import categoryReducer from "../features/category/categorySlice"
import cartReducer from "../features/cart/cartSlice"
import profileReducer from "../features/profile/profileSlice"
export const store = configureStore({
    reducer: {


        slider: sliderReducer,
        wishlist: wishlistReducer,
        categories: categoryReducer,
        products: productReducer,
        cart: cartReducer,
        profile: profileReducer,
    },
});
