import axios, {
  AxiosError,
  type AxiosRequestConfig,
  type AxiosResponse,
} from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api",
  withCredentials: true, // Send cookies (access + refresh tokens)
});

// Token Refresh Queue Handling
type FailedRequest = {
  resolve: (value?: unknown) => void;
  reject: (reason?: unknown) => void;
};

let isRefreshing = false;
let failedQueue: FailedRequest[] = [];

const processQueue = (
  error: AxiosError | null,
  response: AxiosResponse | null = null
) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(response);
    }
  });
  failedQueue = [];
};

// Axios Interceptor for Auto Token Refresh
api.interceptors.response.use(
  (response) => response, // ✅ Success: just pass response
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      _retry?: boolean;
    };

    // ✅ If unauthorized and not already retried
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // ✅ Queue other requests while refresh is in progress
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(() => api(originalRequest));
      }

      isRefreshing = true;

      try {
        // ✅ Attempt refresh
        await axios.post("/api/auth/refresh-token", null, {
          withCredentials: true,
        });

        processQueue(null); // ✅ Resolve queued requests
        return api(originalRequest); // ✅ Retry original request
      } catch (refreshError) {
        processQueue(refreshError as AxiosError, null);
        // Optional: logout / redirect to login
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // ✅ If not 401 or already retried
    return Promise.reject(error);
  }
);

// Export the axios instance
export default api;
