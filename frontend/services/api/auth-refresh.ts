import axios from "axios";

import { refreshAccessTokenRoute } from "@/utils/constants/apiEndPoints";

import { axiosConfig } from "./axios-config";

// Separate client prevents interceptor recursion.
const refreshClient = axios.create(axiosConfig);

// Shares one refresh request across concurrent failures.
let refreshPromise: Promise<void> | null = null;

export const refreshAccessToken = (): Promise<void> => {
  if (!refreshPromise) {
    refreshPromise = refreshClient
      .post(refreshAccessTokenRoute)
      .then(() => undefined)
      .finally(() => {
        // Reset after the refresh completes.
        refreshPromise = null;
      });
  }

  return refreshPromise;
};
