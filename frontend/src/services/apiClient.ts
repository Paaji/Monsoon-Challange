import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { ApiError } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080';

/**
 * Axios instance with interceptors for request/response handling.
 * Centralized error handling and request configuration.
 */
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 90000, // 90 seconds for AI generation
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request interceptor - add request ID for tracing
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const requestId = `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    config.headers['X-Request-Id'] = requestId;
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - normalize errors
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError<ApiError>) => {
    if (error.response) {
      // Server responded with error
      const apiError: ApiError = error.response.data || {
        status: error.response.status,
        error: 'Unknown Error',
        message: 'An unexpected error occurred',
        path: '',
        timestamp: new Date().toISOString(),
      };
      return Promise.reject(apiError);
    }

    if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
      const timeoutError: ApiError = {
        status: 408,
        error: 'Request Timeout',
        message: 'The request took too long. Please try again.',
        path: '',
        timestamp: new Date().toISOString(),
      };
      return Promise.reject(timeoutError);
    }

    if (!error.response) {
      const networkError: ApiError = {
        status: 0,
        error: 'Network Error',
        message: 'Cannot connect to server. Please check your connection.',
        path: '',
        timestamp: new Date().toISOString(),
      };
      return Promise.reject(networkError);
    }

    return Promise.reject(error);
  }
);

export default apiClient;
