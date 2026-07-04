import api from "./axios";
import API_ENDPOINTS from "../utils/apiEndpoints";

export const getCurrentUserApi = () => {
  return api.get(API_ENDPOINTS.USER.ME);
};

export const updateUserApi = (data) => {
  return api.put(API_ENDPOINTS.USER.UPDATE, data);
};

export const deleteUserApi = () => {
  return api.delete(API_ENDPOINTS.USER.DELETE);
};
