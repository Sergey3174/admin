import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  parent: null,
  children: null,
};

const breadcrumsInfoSlice = createSlice({
  name: "breadcrumsInfo",
  initialState: {
    ...initialState,
  },
  reducers: {
    setBreadcrumb: (state, action) => {
      state.parent = action.payload.parent;
      state.children = action.payload.children;
    },
    setBreadcrumbParent: (state, action) => {
      state.parent = action.payload;
    },
    setBreadcrumbChildren: (state, action) => {
      state.children = action.payload;
    },
    clearBreadcrumbParent: (state) => {
      state.parent = initialState.parent;
    },
    clearBreadcrumbChildren: (state) => {
      state.children = initialState.children;
    },
    clearBreadcrumbs: (state) => {
      state.parent = initialState.parent;
      state.children = initialState.children;
    },
  },
});

export const {
  setBreadcrumbParent,
  setBreadcrumbChildren,
  clearBreadcrumbParent,
  clearBreadcrumbChildren,
  clearBreadcrumbs,
  setBreadcrumb,
} = breadcrumsInfoSlice.actions;

export default breadcrumsInfoSlice.reducer;
