import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState: {
        items: [],
        counter: 0,
    },
    reducers: {
        addToWishlist: (state, action) => {
            const item = action.payload;
            const exists = state.items.find(i => i.id === item.id);
            if (!exists) {
                state.items.push(item);
                state.counter += 1;
            }
        },
        removeFromWishlist: (state, action) => {
            state.items = state.items.filter(i => i.id !== action.payload);
        },
        clearWishlist: (state) => {
            state.items = [];
            state.counter = 0;
        },
        resetWishlistCounter: (state) => {
            state.counter = 0;
        }
    }
});

export const { addToWishlist, removeFromWishlist, clearWishlist, resetWishlistCounter } =
    wishlistSlice.actions;

export default wishlistSlice.reducer;
