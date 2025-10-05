import type { ApiResponse } from '../../types';
import { apiClient } from '../api/client';

interface ChangeCurrentPasswordData {
    newPassword: string;
    oldPassword: string;
}

interface ForgotPasswordData {
    email: string;
}

class PasswordService {
    private readonly PASSWORD_CHANGE_ENDPOINTS = {
        CHANGE_CURRENT: '/users/change-password',
        FORGOT: '/users/forgot-password',
        RESET: '/users/reset-password',
    };

    // change password for logged-in users
    async changeCurrentPassword(
        data: ChangeCurrentPasswordData
    ): Promise<void> {
        try {
            await apiClient.post<ApiResponse>(
                this.PASSWORD_CHANGE_ENDPOINTS.CHANGE_CURRENT,
                data
            );
        } catch (error) {
            throw error;
        }
    }

    // send reset link to user email
    // note: email will not be sent because Freeapi.app
    // backend is not configured for that.
    async forgotPassword(data: ForgotPasswordData): Promise<void> {
        try {
            await apiClient.post<ApiResponse>(
                this.PASSWORD_CHANGE_ENDPOINTS.FORGOT,
                data
            );
        } catch (error) {
            throw error;
        }
    }
}

export const passwordService = new PasswordService();
