import api from "./axios";
import API_ENDPOINTS from "../utils/apiEndpoints";

export const signupApi = (data) => {
  return api.post(API_ENDPOINTS.AUTH.SIGNUP, data);
};

export const loginApi = (data) => {
  return api.post(API_ENDPOINTS.AUTH.LOGIN, data);
};
