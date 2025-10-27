import { combineReducers } from "redux";
import shopDetailsReducer from "./ShopDetailsReducer";
import CustomScreensReducer from "./CustomScreensReducer";

const Reducer = combineReducers({
  shopDetails: shopDetailsReducer,
  customScreens: CustomScreensReducer,
});

export default Reducer;
