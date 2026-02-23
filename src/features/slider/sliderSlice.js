import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

export const fetchSlider = createAsyncThunk("slider/fetchSlider", async () => {
    const res = await axiosInstance.get("/slider");
    return res.data;
});

const sliderSlice = createSlice({
    name: "slider",
    initialState: {
        data: [],
        loading: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchSlider.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchSlider.fulfilled, (state, action) => {
                state.data = action.payload;
                state.loading = false;
            })
            .addCase(fetchSlider.rejected, (state) => {
                state.loading = false;
            });
    },
});

export default sliderSlice.reducer;
