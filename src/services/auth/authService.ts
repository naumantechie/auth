import type {
    ApiResponse,
    AuthResponse,
    LoginCredentials,
    RegisterData,
    User,
} from '../../types';
import { apiClient } from '../api/client';
import { tokenService } from './tokenService';

class AuthService {
    private readonly AUTH_ENDPOINTS = {
        REGISTER: '/users/register',
        LOGIN: '/users/login',
        LOGOUT: '/users/logout',
        CURRENT_USER: '/users/current-user',
        REFRESH_TOKEN: '/users/refresh-token',
    };

    // register user
    async register(userData: RegisterData): Promise<AuthResponse> {
        try {
            const response = await apiClient.post<ApiResponse<AuthResponse>>(
                this.AUTH_ENDPOINTS.REGISTER,
                userData
            );

            const { accessToken, refreshToken, user } = response.data.data;

            //store tokens
            tokenService.setTokens(accessToken, refreshToken);

            return { accessToken, refreshToken, user };
        } catch (error) {
            throw error;
        }
    }

    // login user
    async login(credentials: LoginCredentials): Promise<AuthResponse> {
        try {
            const response = await apiClient.post<ApiResponse<AuthResponse>>(
                this.AUTH_ENDPOINTS.LOGIN,
                credentials
            );
            const { accessToken, refreshToken, user } = response.data.data;

            // store tokens
            tokenService.setTokens(accessToken, refreshToken);

            return { accessToken, refreshToken, user };
        } catch (error) {
            throw error;
        }
    }

    // logout user
    async logout(): Promise<void> {
        try {
            await apiClient.post(this.AUTH_ENDPOINTS.LOGOUT);
        } catch (error) {
            // even if API call fails, clear local tokens
            console.log('Logout API failed:', error);
        } finally {
            // always clear token on logout
            tokenService.clearTokens();
        }
    }

    // get current user
    async getCurrentUser(): Promise<User> {
        try {
            const response = await apiClient.get<ApiResponse<User>>(
                this.AUTH_ENDPOINTS.CURRENT_USER,
                {}
            );

            return response.data.data;
        } catch (error) {
            throw error;
        }
    }

    // refresh access token
    async refreshToken(): Promise<string> {
        try {
            const refreshToken = tokenService.getRefreshToken();

            if (!refreshToken) throw new Error('No refresh token available');

            const response = await apiClient.post<
                ApiResponse<{ accessToken: string }>
            >(this.AUTH_ENDPOINTS.REFRESH_TOKEN, { refreshToken });

            const { accessToken } = response.data.data;
            tokenService.setAccessToken(accessToken);

            return accessToken;
        } catch (error) {
            // in case refresh fails
            tokenService.clearTokens();
            throw error;
        }
    }

    // check if user is authenticated
    isAuthticated(): boolean {
        return tokenService.isAuthenticated();
    }
}

export const authService = new AuthService();
