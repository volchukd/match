import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios, { type AxiosResponse } from "axios";
import { API_BASE_URL_PUBLIC } from "@/shared/config/api";
import { User as UserTypes } from "@/entities/user/model/types";

type ExampleItem = Pick<UserTypes.Public, "id" | "name" | "email">;

interface ExampleState {
  items: ExampleItem[];
  loading: boolean;
  error: string | null;
}

const initialState: ExampleState = {
  items: [],
  loading: false,
  error: null,
};

export const fetchItems = createAsyncThunk("example/fetchItems", async () => {
  try {
    const { data } = await axios.get<ExampleItem[], AxiosResponse<ExampleItem[]>, never>(
      `${API_BASE_URL_PUBLIC}/users`,
    );
    return data;
  } catch {
    throw new Error("Failed to fetch");
  }
});

const exampleSlice = createSlice({
  name: "example",
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchItems.fulfilled, (state, action: PayloadAction<ExampleItem[]>) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Unknown error";
      });
  },
});

export const { clearError } = exampleSlice.actions;
export default exampleSlice.reducer;
