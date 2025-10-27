import { SET_SHOP_DETAILS } from "../../Utils/Constent";

const initialState = {
  client_plan: null,
  bottom_bar_settings: [],
  color_scheme_settings: [],
  font_settings: [],
  custom_screens: [],
  shop_display_banner: {
  },
};

export default function ShopDetailsReducer(state = initialState, action) {
  switch (action.type) {
    case SET_SHOP_DETAILS: {
      return { ...state, ...action.payload };
    }
    default: {
      return state;
    }
  }
}
