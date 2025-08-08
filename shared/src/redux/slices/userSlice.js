import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { adminLogin, memberLogin } from '../../services/APIClient';
import { PROJECT_TYPES } from '../../utils/Constant';

const initialState = {
  userDetail: {},
  projectType: PROJECT_TYPES,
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

      console.log('Member login response:', response);
      return response;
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
   
    },

    updateUserDetail: (state, action) => {
      state.userDetail = {
        ...state.userDetail,
        ...action.payload,
      };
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
  },
});

export const { clearUserData, updateUserDetail } = userSlice.actions;
export default userSlice.reducer;
