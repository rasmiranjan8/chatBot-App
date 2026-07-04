import { create } from "zustand";

import * as authService from "../services/authService";
import { storage } from "../utils/storage";

const useAuthStore = create((set) => ({
  user: null,

  token: storage.getToken(),

  isAuthenticated: !!storage.getToken(),

  loading: false,

  error: null,

  login: async (credentials) => {
    set({
      loading: true,
      error: null,
    });

    try {
      // Backend API
      const response = await authService.login(credentials);

      storage.setToken(response.accessToken);

      set({
        token: response.accessToken,

        user: {
          id: response.userId,
          username: response.username,
        },

        isAuthenticated: true,
        loading: false,
      });

      return true;
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.message ?? "Login failed",
      });

      return false;
    }
  },

  signup: async (userData) => {
    set({
      loading: true,
      error: null,
    });

    try {
      const user = await authService.signup(userData);

      set({
        loading: false,
      });

      return user;
    } catch (error) {
      set({
        loading: false,

        error: error.response?.data?.message ?? "Signup failed.",
      });

      throw error;
    }
  },

  logout: () => {
    storage.removeToken();
    storage.removeUser();

    set({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,
      error: null,
    });
  },

  loadCurrentUser: async () => {
    try {
      const user = await authService.getCurrentUser();

      set({
        user,
        isAuthenticated: true,
      });
    } catch {
      storage.removeToken();

      set({
        user: null,
        token: null,
        isAuthenticated: false,
      });
    }
  },

  clearError: () =>
    set({
      error: null,
    }),
}));

export default useAuthStore;
