import axios from "axios";
import qs from "qs";
import { useAppBridge } from "@shopify/app-bridge-react";

const baseUrl2 = "https://cb68cffc8b0e.ngrok-free.app"; // Replace with your backend URL

const instance = axios.create();

const ApiService = () => {
  const shopify = useAppBridge();
  if (shopify.environment.mobile || shopify.environment.embedded) {
    instance.interceptors.request.use(async function (config) {
      return await shopify.idToken().then((token) => {
        config.headers["Authorization"] = `Bearer ${token}`;
        config.headers["ngrok-skip-browser-warning"] = "true";
        return config;
      });
    });
  } else {
    instance.interceptors.request.use(function (config) {
      const localData = window.location.search;
      let urlParams = new URLSearchParams(localData);
      urlParams.toString();
      const params = Object.fromEntries(urlParams);
      config.headers["Authorization"] = JSON.stringify(params);
      return config;
    });
  }

  const fetchData = async (method, url, data, isFormData, header) => {
    const config = {
      headers: {
        ...(header || {}),
        "Content-Type": isFormData ? "multipart/form-data" : "application/json",
      },
    };

    let result = "";

    try {
      const res = await instance[method](url, data, config);
      if (res.status === 200) {
        result = { ...res.data, apiStatus: res.status };
      } else {
        result = { ...res.data, apiStatus: res.status };
      }
    } catch (e) {
      result = { ...e?.response?.data, apiStatus: e.status };
    }

    return result;
  };

  //----------------------------API-Methods-----------------------------//

  const getData = async (url, header) => {
    return await fetchData("get", url, null, false, header);
  };

  const postData = async (url, data, isFormData, header) => {
    return await fetchData("post", url, data, isFormData, header);
  };

  const putData = async (url, data, isFormData, header) => {
    return await fetchData("put", url, data, isFormData, header);
  };

  const deleteData = async (url, header) => {
    return await fetchData("delete", url, null, false, header);
  };

  //---------------------------------------------------------------------//

  //--------------------------------API----------------------------------//

  return {
    // getGoogleFont: async () => await getData(`${googleFontUrl}`),
    getGoogleFont: async () =>
      await getData(`${baseUrl2}/external-apis/google-fonts`),

    onPublishApp: async (payload) =>
      await postData(`${baseUrl2}/themes/publish-to-app`, payload),
    getImageList: async (payload) =>
      await getData(
        `${baseUrl2}/files?after=${payload?.cursor || ""}&first=${
          payload?.limit || 20
        }`
      ),
    imageUpload: async (payload) =>
      await postData(`${baseUrl2}/files/upload`, payload, true),
    imageDelete: async (payload) =>
      await deleteData(`${baseUrl2}/files/delete`, payload),
    getShopDetail: async (payload) =>
      await getData(`${baseUrl2}/shops/details`),

    getThemeList: async (payload) =>
      await getData(`${baseUrl2}/themes?shopId=${payload}`),

    // getSettings: async (payload, type , customScreenId) => await getData(`${baseUrl2}/themes/single?id=${payload}&type=${type}&customScreenId=${customScreenId}`),
    getSettings: async (payload, type, customScreenId) =>
      await getData(
        `${baseUrl2}/themes/single?id=${payload}&type=${
          type || ""
        }&customScreenId=${customScreenId || ""}`
      ),
    onUpdateSettings: async (payload) =>
      await postData(`${baseUrl2}/themes`, payload),
    onSectionDeleteSettings: async (payload) =>
      await deleteData(`${baseUrl2}/sections?id=${payload}`),
    onBlockDeleteSettings: async (payload) =>
      await deleteData(`${baseUrl2}/section-blocks?id=${payload}`),
    onSectionorderchange: async (payload) =>
      await postData(`${baseUrl2}/sections/reorder`, payload),
    onBlockorderchange: async (payload) =>
      await postData(`${baseUrl2}/section-blocks/reorder`, payload),

    onCreateScreen: async (payload) =>
      await postData(`${baseUrl2}/screens`, payload),
    getCustomScreen: async (payload) =>
      await getData(`${baseUrl2}/screens/custom?themeId=${payload}`),
    onScreenDelete: async (payload) =>
      await deleteData(`${baseUrl2}/screens?id=${payload}`),
    ongetScreenById: async (payload) =>
      await getData(`${baseUrl2}/screens/single?id=${payload}`),
    onScreenUpdate: async (payload) =>
      await putData(`${baseUrl2}/screens`, payload),

    getSectionList: async (payload) =>
      await postData(`${baseUrl2}/screens/sections`, payload),
    // blog api
    getBlogListData: async (payload) =>
      await getData(`${baseUrl2}/blogs/articles?shopDomain=${payload}`),
    getBlogDetails: async (payload, articleId) =>
      await getData(
        `${baseUrl2}/blogs/articles-by-ids?shopDomain=${payload}&articleIds=${articleId}`
      ),
    // plan api
    getPlanStatus: async (payload) =>
      await getData(`${baseUrl2}/shops/subscription-status`),
    onPlanUpgrade: async (payload) =>
      await postData(`${baseUrl2}/shops/select-plan`, payload),
    onCancelPlan: async (payload) =>
      await postData(`${baseUrl2}/shops/cancel-subscription`, payload),
  };
};
export default ApiService;
