import axios, { type InternalAxiosRequestConfig } from "axios";

import { handleSessionExpired } from "./auth-expired-session";
import { refreshAccessToken } from "./auth-refresh";
import { axiosConfig } from "./axios-config";

// Main Axios instance for application API requests.
const api = axios.create(axiosConfig);

// Tracks whether a request has already been retried.
type RetryableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

// Prevents authentication requests from triggering token refresh.
const isAuthEndpoint = (url: string) => url.includes("/auth/login") || url.includes("/auth/refresh-token");

// Handles successful responses and authentication failures.
api.interceptors.response.use(
  // Successful response: return it directly to the API caller.
  (response) => response,

  // Failed response: handle eligible 401 errors.
  async (error: unknown) => {
    // Only handle Axios errors.
    if (!axios.isAxiosError(error)) {
      throw error;
    }

    // Get the configuration of the failed request.
    const originalRequest = error.config as RetryableRequestConfig | undefined;

    // Only process eligible 401 responses.
    if (
      !originalRequest ||
      error.response?.status !== 401 ||
      isAuthEndpoint(originalRequest.url ?? "") ||
      originalRequest._retry
    ) {
      throw error;
    }

    // Prevent retrying the same request more than once.
    originalRequest._retry = true;

    // Attempt to refresh the access token.
    try {
      await refreshAccessToken();
    } catch (refreshError) {
      // Check whether the refresh request failed due to an expired session.
      const status = axios.isAxiosError(refreshError) ? refreshError.response?.status : undefined;

      if (status === 401) {
        handleSessionExpired();
      }

      // Propagate the refresh failure to the API caller.
      throw refreshError;
    }

    // Retry the original request after a successful refresh.
    try {
      return await api(originalRequest);
    } catch (retryError) {
      // Check whether the retried request is still unauthorized.
      const status = axios.isAxiosError(retryError) ? retryError.response?.status : undefined;

      if (status === 401) {
        handleSessionExpired();
      }

      // Propagate the retry failure to the API caller.
      throw retryError;
    }
  },
);

export default api;
