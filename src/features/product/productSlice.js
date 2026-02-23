// src/features/product/productSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

// Existing fetches...
export const fetchProducts = createAsyncThunk("products/fetchAll", async () => {
    const res = await axiosInstance.get("/products");
    return res.data;
});

export const fetchProductsByCategory = createAsyncThunk(
    "products/fetchByCategory",
    async (category) => {
        const res = await axiosInstance.get(`/products?category=${category}`);
        return res.data;
    }
);

// NEW: fetch single product by ID
export const fetchProductById = createAsyncThunk(
    "products/fetchById",
    async (id) => {
        const res = await axiosInstance.get(`/products/${id}`);
        return res.data;
    }
);

const productSlice = createSlice({
    name: "products",
    initialState: {
        data: [],
        filtered: [],
        selectedProduct: null,  // For ProductDetails
        searchQuery: "",
        loading: false,
        error: null,
    },
    reducers: {
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload.toLowerCase();
            state.filtered = state.data.filter((product) =>
                product.name.toLowerCase().includes(state.searchQuery)
            );
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
                state.filtered = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
                state.data = action.payload;
                state.filtered = action.payload;
            })

            // Single product
            .addCase(fetchProductById.pending, (state) => {
                state.loading = true;
                state.selectedProduct = null;
            })
            .addCase(fetchProductById.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedProduct = action.payload;
            })
            .addCase(fetchProductById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export const { setSearchQuery } = productSlice.actions;
export default productSlice.reducer;
