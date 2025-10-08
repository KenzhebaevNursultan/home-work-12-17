import { createSlice } from "@reduxjs/toolkit";

const languageSlice = createSlice({
  name: "yazyk",
  initialState: "en",
  reducers: {
    ozgort: (state, action) => {
      state = action.payload;
      return state;
    },
  },
});

export const { ozgort } = languageSlice.actions;

export default languageSlice.reducer;
