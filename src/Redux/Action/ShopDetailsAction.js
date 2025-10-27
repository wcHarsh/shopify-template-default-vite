import { SET_SHOP_DETAILS } from "../../Utils/Constent";

export const ShopDetailsAction = (objValues) => {
  return {
    type: SET_SHOP_DETAILS,
    payload: objValues,
  };
};
