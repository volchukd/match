import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { AdminUser as AdminUserTypes } from "@/entities/user/model/types";

/** Row type for admin users list / forms (API JSON shape). */
export type AdminUser = AdminUserTypes.Public;

interface AdminState {
  users: AdminUser[];
  loading: boolean;
  creating: boolean;
  error: string | null;
  createError: string | null;
  /** userId currently being updated per operation, null when idle */
  passwordChangeUserId: string | null;
  profileUpdateUserId: string | null;
  revokeSessionsUserId: string | null;
}

const initialState: AdminState = {
  users: [],
  loading: false,
  creating: false,
  error: null,
  createError: null,
  passwordChangeUserId: null,
  profileUpdateUserId: null,
  revokeSessionsUserId: null,
};

export const fetchAdminUsers = createAsyncThunk("admin/fetchUsers", async () => {
  try {
    const { data } = await axios.get<AdminUser[]>("/api/admin/users");
    return data;
  } catch (error: unknown) {
    if (axios.isAxiosError<{ error?: string }>(error)) {
      throw new Error(error.response?.data?.error ?? "Failed to fetch admin users");
    }
    throw new Error("Failed to fetch admin users");
  }
});

export const createAdminUser = createAsyncThunk(
  "admin/createUser",
  async (payload: AdminUserTypes.CreateBody) => {
    try {
      const { data } = await axios.post<AdminUser>("/api/admin/users", payload);
      return data;
    } catch (error: unknown) {
      if (axios.isAxiosError<{ error?: string }>(error)) {
        throw new Error(error.response?.data?.error ?? "Failed to create users");
      }
      throw new Error("Failed to create users");
    }
  },
);

export const updateAdminUserProfile = createAsyncThunk(
  "admin/updateUserProfile",
  async ({ userId, name, email }: { userId: string; name: string; email: string }) => {
    const payload: AdminUserTypes.UpdateProfileBody = { name, email };
    try {
      const { data } = await axios.patch<AdminUser>(`/api/admin/users/${userId}`, payload);
      return data;
    } catch (error: unknown) {
      if (axios.isAxiosError<{ error?: string }>(error)) {
        throw new Error(error.response?.data?.error ?? "Failed to update users");
      }
      throw new Error("Failed to update users");
    }
  },
);

export const revokeAdminUserSessions = createAsyncThunk(
  "admin/revokeUserSessions",
  async ({ userId }: { userId: string }) => {
    try {
      const { data } = await axios.post<AdminUser>(`/api/admin/users/${userId}/revoke-sessions`);
      return data;
    } catch (error: unknown) {
      if (axios.isAxiosError<{ error?: string }>(error)) {
        throw new Error(error.response?.data?.error ?? "Failed to revoke sessions");
      }
      throw new Error("Failed to revoke sessions");
    }
  },
);

export const changeAdminUserPassword = createAsyncThunk(
  "admin/changeUserPassword",
  async ({ userId, password }: { userId: string; password: string }) => {
    const payload: AdminUserTypes.ChangePasswordBody = { password };
    try {
      const { data } = await axios.patch<AdminUser>(`/api/admin/users/${userId}/password`, payload);
      return data;
    } catch (error: unknown) {
      if (axios.isAxiosError<{ error?: string }>(error)) {
        throw new Error(error.response?.data?.error ?? "Failed to change password");
      }
      throw new Error("Failed to change password");
    }
  },
);

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    clearCreateError(state) {
      state.createError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminUsers.fulfilled, (state, action: PayloadAction<AdminUser[]>) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchAdminUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Unknown error";
      })
      .addCase(createAdminUser.pending, (state) => {
        state.creating = true;
        state.createError = null;
      })
      .addCase(createAdminUser.fulfilled, (state, action: PayloadAction<AdminUser>) => {
        state.creating = false;
        state.users.unshift(action.payload);
      })
      .addCase(createAdminUser.rejected, (state, action) => {
        state.creating = false;
        state.createError = action.error.message ?? "Unknown error";
      })
      .addCase(changeAdminUserPassword.pending, (state, action) => {
        state.passwordChangeUserId = action.meta.arg.userId;
      })
      .addCase(changeAdminUserPassword.fulfilled, (state, action: PayloadAction<AdminUser>) => {
        state.passwordChangeUserId = null;
        const idx = state.users.findIndex((u) => u.id === action.payload.id);
        if (idx >= 0) {
          state.users[idx] = action.payload;
        }
      })
      .addCase(changeAdminUserPassword.rejected, (state) => {
        state.passwordChangeUserId = null;
      })
      .addCase(updateAdminUserProfile.pending, (state, action) => {
        state.profileUpdateUserId = action.meta.arg.userId;
      })
      .addCase(updateAdminUserProfile.fulfilled, (state, action: PayloadAction<AdminUser>) => {
        state.profileUpdateUserId = null;
        const idx = state.users.findIndex((u) => u.id === action.payload.id);
        if (idx >= 0) {
          state.users[idx] = action.payload;
        }
      })
      .addCase(updateAdminUserProfile.rejected, (state) => {
        state.profileUpdateUserId = null;
      })
      .addCase(revokeAdminUserSessions.pending, (state, action) => {
        state.revokeSessionsUserId = action.meta.arg.userId;
      })
      .addCase(revokeAdminUserSessions.fulfilled, (state, action: PayloadAction<AdminUser>) => {
        state.revokeSessionsUserId = null;
        const idx = state.users.findIndex((u) => u.id === action.payload.id);
        if (idx >= 0) {
          state.users[idx] = action.payload;
        }
      })
      .addCase(revokeAdminUserSessions.rejected, (state) => {
        state.revokeSessionsUserId = null;
      });
  },
});

export const { clearCreateError } = adminSlice.actions;
export default adminSlice.reducer;
