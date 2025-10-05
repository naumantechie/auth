import { useAppDispatch, useAppSelector } from '../store';
import {
    clearError,
    getCurrentUser,
    loginUser,
    logoutUser,
    registerUser,
} from '../store/slices/authSlice';
import type { LoginCredentials, RegisterData } from '../types';

export const useAuth = () => {
    const dispatch = useAppDispatch();
    const { isAuthenticated, user, isLoading, error } = useAppSelector(
        (state) => state.auth
    );

    // auth actions
    const register = (userData: RegisterData) => {
        return dispatch(registerUser(userData));
    };

    const login = (userCredentials: LoginCredentials) => {
        return dispatch(loginUser(userCredentials));
    };

    const logout = () => {
        return dispatch(logoutUser());
    };

    const refreshCurrentUser = () => {
        return dispatch(getCurrentUser());
    };

    const clearAuthError = () => {
        return dispatch(clearError());
    };

    return {
        // state
        isAuthenticated,
        user,
        isLoading,
        error,

        // actions
        register,
        login,
        logout,
        refreshCurrentUser,
        clearAuthError,
    };
};
