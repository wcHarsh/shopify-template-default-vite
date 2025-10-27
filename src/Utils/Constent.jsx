import ApiService from "./ApiService";

export const SET_SHOP_DETAILS = "SET_SHOP_DETAILS";
export const SET_CUSTOM_SCREENS = "SET_CUSTOM_SCREENS";
export const baseUrl = "/uncap/";

export const shopname = (string) => {
  return string.replace(".myshopify.com", "");
};
export const apiService = ApiService();
