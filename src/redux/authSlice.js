import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  email: "",
  mobile: "",
  otpStatus: "idle",
  authStatus: "idle",
  resetStatus: "idle",
  otpVerified: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setEmail(state, action) {
      state.email = action.payload;
    },
    setMobile(state, action) {
      state.mobile = action.payload;
    },
    setOtpStatus(state, action) {
      state.otpStatus = action.payload;
      state.otpVerified = action.payload === "success";
    },
    setAuthStatus(state, action) {
      state.authStatus = action.payload;
    },
    setResetStatus(state, action) {
      state.resetStatus = action.payload;
    },
    resetFlowState(state) {
      state.email = "";
      state.mobile = "";
      state.otpStatus = "idle";
      state.authStatus = "idle";
      state.resetStatus = "idle";
      state.otpVerified = false;
    },
  },
});

export const {
  setEmail,
  setMobile,
  setOtpStatus,
  setAuthStatus,
  setResetStatus,
  resetFlowState,
} = authSlice.actions;

export default authSlice.reducer;
