import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { adminLogin, memberLogin } from '../../services/APIClient';
import { PROJECT_TYPES } from '../../utils/Constant';
import { fetchSettingsAPI, STATUS_CODES } from '@in-detail/shared';

const initialState = {
  userDetail: {},
  projectType: PROJECT_TYPES,
  colors: {},
  isLoading: false,
};

//  Admin Login
export const handleAdminLogin = createAsyncThunk(
  'user/handleAdminLogin',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await adminLogin(formData);
      return response;
    } catch (error) {
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);

//  Member Login
export const handleMemberLogin = createAsyncThunk(
  'user/handleMemberLogin',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await memberLogin(formData);

      return response;
    } catch (error) {
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);

// Async thunk to fetch settings
export const fetchSettings = createAsyncThunk(
  'user/fetchSettings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchSettingsAPI(true);
      if (response?.data?.code === STATUS_CODES.SUCCESS) {
        return response.data.data;
      }
      return rejectWithValue(response?.data);
    } catch (error) {
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);

// Slice
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearUserData: (state) => {
      state.userDetail = {};
      state.colors = {};
      state.userDetail = {}
    },

    updateUserDetail: (state, action) => {
      state.userDetail = {
        ...state.userDetail,
        ...action.payload,
      };
    },

    updateColors: (state, action) => {
      state.colors = action.payload;
    },

    
  },
  extraReducers: (builder) => {
    // Admin
    builder
      .addCase(handleAdminLogin.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(handleAdminLogin.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.userDetail = {
          ...payload?.data,
          type: PROJECT_TYPES.ADMIN,
        };
      })
      .addCase(handleAdminLogin.rejected, (state) => {
        state.isLoading = false;
      });

    // Member
    builder
      .addCase(handleMemberLogin.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(handleMemberLogin.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.userDetail = {
          ...payload?.data,
          type: PROJECT_TYPES.TEAM_MEMBER,
        };
      })
      .addCase(handleMemberLogin.rejected, (state) => {
        state.isLoading = false;
      });

    // settings
    builder
      .addCase(fetchSettings.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchSettings.fulfilled, (state, { payload }) => {
        state.isLoading = false;

        // ✅ Convert array -> object: { pending: "#b26924", inProgress: "#EA0600", ... }
        state.colors = Array.isArray(payload?.colors)
          ? payload.colors.reduce((acc, item) => {
              if (item.key && item.color) {
                acc[item.key] = item.color;
              }
              return acc;
            }, {})
          : {};

        // state.approvalTypes = payload?.approvalTypes || [];
        // state.hourlyRate = payload?.hourlyRate || null;
      })

      .addCase(fetchSettings.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { clearUserData, updateUserDetail, updateColors } =
  userSlice.actions;
export default userSlice.reducer;
