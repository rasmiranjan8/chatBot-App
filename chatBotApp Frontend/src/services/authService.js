import { loginApi, signupApi } from "../api/authApi";
import { getCurrentUserApi } from "../api/userApi";

export const login = async (credentials) => {
  const response = await loginApi(credentials);
  return response.data;
};

export const signup = async (userData) => {
  const response = await signupApi(userData);
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await getCurrentUserApi();
  return response.data;
};
