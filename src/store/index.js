import {
  combineReducers,
  configureStore,
  createAction,
} from "@reduxjs/toolkit";
import tariffRequestsReducer from "./slices/tariffRequestsSlice";
import userInfoReducer from "./slices/userInfo";
import breadcrumsInfo from "./slices/breadcrumsInfo";

export const resetStore = createAction("app/resetStore");

const appReducer = combineReducers({
  tariffRequests: tariffRequestsReducer,
  userInfo: userInfoReducer,
  breadcrumsInfo: breadcrumsInfo,
});

const rootReducer = (state, action) => {
  if (action.type === resetStore.type) {
    return appReducer(undefined, action);
  }

  return appReducer(state, action);
};

const store = configureStore({
  reducer: rootReducer,
});

export default store;
