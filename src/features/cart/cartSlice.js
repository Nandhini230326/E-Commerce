import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: [],
        counter: 0,  // for badge
    },
    reducers: {
        addToCart: (state, action) => {
            const item = action.payload;
            const exists = state.items.find(i => i.id === item.id);

            if (!exists) {
                state.items.push(item);
                state.counter += 1;   // only new items count
            }
        },
        removeFromCart: (state, action) => {
            state.items = state.items.filter(i => i.id !== action.payload);
        },
        clearCart: (state) => {
            state.items = [];
            state.counter = 0;
        },
        resetCartCounter: (state) => {
            state.counter = 0; // << reset badge only
        }
    }
});

export const { addToCart, removeFromCart, clearCart, resetCartCounter } = cartSlice.actions;
export default cartSlice.reducer;
