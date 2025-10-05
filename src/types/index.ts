// user related types
export interface User {
    _id: string;
    username: string;
    email: string;
    role: string;
    loginType: string;
    isEmailVerified: boolean;
    createdAt: string;
    updatedAt: string;
}

// auth request types
export interface RegisterData {
    email: string;
    password: string;
    role?: string;
    username: string;
}

export interface LoginCredentials {
    username: string;
    password: string;
}

// API response types
export interface ApiResponse<T = any> {
    statusCode: number;
    data: T;
    success: boolean;
    message: string;
}

export interface AuthResponse {
    user: User;
    accessToken: string;
    refreshToken: string;
}

// error types
export interface ApiError {
    statusCode: number;
    message: string;
    success: boolean;
    errors?: Array<{
        field: string;
        message: string;
    }>;
}
