import { SET_CUSTOM_SCREENS } from "../../Utils/Constent";

export const CustomScreensAction = (screens) => {
  return {
    type: SET_CUSTOM_SCREENS,
    payload: screens,
  };
};
