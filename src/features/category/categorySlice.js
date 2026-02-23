import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance"

export const fetchCategories = createAsyncThunk(
    "category/fetchCategories",
    async () => {
        const res = await axiosInstance.get("/categories");
        return res.data;
    }
);

const categorySlice = createSlice({
    name: "categories",
    initialState: {
        data: [],
        loading: false,
        error: null
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCategories.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchCategories.rejected, (state) => {
                state.loading = false;
                state.error = "Failed to fetch categories";
            });
    },
});

export default categorySlice.reducer;
