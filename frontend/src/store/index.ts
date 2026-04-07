import { configureStore } from "@reduxjs/toolkit";
import exampleReducer from "./slices/exampleSlice";
import adminReducer from "@/features/admin-users/model/adminSlice";

export const store = configureStore({
  reducer: {
    example: exampleReducer,
    admin: adminReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
