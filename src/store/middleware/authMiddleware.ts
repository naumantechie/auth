import { createListenerMiddleware } from '@reduxjs/toolkit';
import { tokenService } from '../../services/auth/tokenService';
import {
    getCurrentUser,
    loginUser,
    logoutUser,
    registerUser,
} from '../slices/authSlice';

export const authMiddleware = createListenerMiddleware();

// initialize auth state from locatStorage on app start
export const initializeAuth = () => {
    return async (dispatch: any) => {
        if (tokenService.isAuthenticated()) {
            try {
                // if token exists, get current user
                await dispatch(getCurrentUser());
            } catch (error) {
                // if getCurrentUser fails
                tokenService.clearTokens();
            }
        }
    };
};

// listen for successfull login/register to store tokens
authMiddleware.startListening({
    matcher: (action) =>
        loginUser.fulfilled.match(action) ||
        registerUser.fulfilled.match(action),
    effect: (action) => {
        const { accessToken, refreshToken } = action.payload;
        tokenService.setTokens(accessToken, refreshToken);
    },
});

// listen for logout to clear tokens
authMiddleware.startListening({
    matcher: (action) => logoutUser.fulfilled.match(action),
    effect: () => {
        tokenService.clearTokens();
    },
});

// listen for auth errors to clear tokens
authMiddleware.startListening({
    matcher: (action) =>
        loginUser.rejected.match(action) ||
        getCurrentUser.rejected.match(action),
    effect: () => {
        tokenService.clearTokens();
    },
});
