import type {
    AxiosInstance,
    AxiosResponse,
    InternalAxiosRequestConfig,
} from 'axios';
import axios from 'axios';
import type { ApiError } from '../../types';

const BASE_URL = 'https://api.freeapi.app/api/v1';

class ApiClient {
    private client: AxiosInstance;

    constructor() {
        this.client = axios.create({
            baseURL: BASE_URL,
            timeout: 10000,
            headers: {
                accept: 'application/json',
                'Content-type': 'application/json',
            },
        });

        this.setupInterceptors();
    }

    // adds auth tokens automatically
    private setupInterceptors() {
        this.client.interceptors.request.use(
            (config: InternalAxiosRequestConfig) => {
                const token = localStorage.getItem('accessToken');
                if (token && config.headers)
                    config.headers.Authorization = `Bearer ${token}`;
                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );

        this.client.interceptors.response.use(
            (response: AxiosResponse) => response,
            (error) => {
                if (error.response?.status === 401) {
                    // token expired or invalid
                    localStorage.removeItem('accessToken');
                    localStorage.removeItem('refreshToken');
                    window.location.href = '/login';
                }

                const apiError: ApiError = {
                    statusCode: error.response?.status || 500,
                    message:
                        error.response?.data?.message || 'Something went wrong',
                    success: false,
                    errors: error.response?.data?.errors || [],
                };

                return Promise.reject(apiError);
            }
        );
    }

    // reusable http methods
    public get<T>(url: string, config: {}) {
        return this.client.get<T>(url, config);
    }

    public post<T>(url: string, data = {}, config = {}) {
        return this.client.post<T>(url, data, config);
    }

    public put<T>(url: string, data = {}, config = {}) {
        return this.client.put<T>(url, data, config);
    }

    public delete<T>(url: string, config = {}) {
        return this.client.delete<T>(url, config);
    }

    public patch<T>(url: string, data = {}, config = {}) {
        return this.client.patch<T>(url, data, config);
    }
}

export const apiClient = new ApiClient();
