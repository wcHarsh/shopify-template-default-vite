import { SET_CUSTOM_SCREENS } from "../../Utils/Constent";

const initialState = [];

export default function CustomScreensReducer(state = initialState, action) {
  switch (action.type) {
    case SET_CUSTOM_SCREENS: {
      return action.payload; // replace with new screens
    }
    default: {
      return state;
    }
  }
}
