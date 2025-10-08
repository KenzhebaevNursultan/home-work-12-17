import { createSlice } from "@reduxjs/toolkit";

export type Theme = "ligthTheme" | "darkTheme";
const abal: Theme = "ligthTheme";

const temaSlice = createSlice({
  name: "tema",
  initialState: abal,
  reducers: {
    menyay: (state): any =>
      state === "ligthTheme" ? "darkTheme" : "ligthTheme",
  },
});

export const { menyay } = temaSlice.actions;

export default temaSlice.reducer;
