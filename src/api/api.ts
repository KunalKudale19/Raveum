import axios, { AxiosInstance, AxiosError } from 'axios';

const BASE_URL = 'https://apis.raveum.com/v1';
const PROPERTIES_ENDPOINT = '/properties';

export interface ApiError {
  message: string;
  status?: number;
  data?: any;
  isNetworkError?: boolean;
}

const client: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

async function performRequest<T>(fn: () => Promise<T>): Promise<{ data?: T; error?: ApiError }> {
  try {
    const res = await fn();
    // axios responses have a `data` property
    return { data: (res as any).data as T };
  } catch (e) {
    const err = e as AxiosError;
    const apiError: ApiError = {
      message: err.message || 'An error occurred while making the request',
    };

    if (err.response) {
      apiError.status = err.response.status;
      apiError.data = err.response.data;
    } else if (err.request) {
      // Request was made but no response received
      apiError.isNetworkError = true;
    }

    return { error: apiError };
  }
}

/**
 * Create a property by POSTing to /v1/properties
 * Returns an object with either `data` (successful response data) or `error` (normalized error)
 */
export async function createProperty(payload: unknown): Promise<{ data?: any; error?: ApiError }> {
  return performRequest(() => client.post(PROPERTIES_ENDPOINT, payload));
}

// Export the axios client in case callers need to set auth headers later
export { client as apiClient };

