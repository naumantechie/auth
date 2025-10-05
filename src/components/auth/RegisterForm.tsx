import { useForm, type SubmitHandler } from 'react-hook-form';
import type { RegisterData } from '../../types';
import { useAuth } from '../../hooks/useAuth';
import Input from '../formElements/Input';

interface RegisterFormData {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
}

const RegisterForm = () => {
    const { register: registerUser, error, clearAuthError } = useAuth();
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
        reset,
    } = useForm<RegisterFormData>();

    const password = watch('password'); // watch password for confirm password field validation

    const onSubmit: SubmitHandler<RegisterFormData> = async (data) => {
        try {
            clearAuthError(); // clear previous errors
            const userData: RegisterData = {
                username: data.username,
                email: data.email,
                password: data.password,
                role: 'ADMIN',
            };

            await registerUser(userData).unwrap();
            reset(); // clear form on success
        } catch (err) {
            // handled with redux so just logging it in console
            console.log('Registration failed: ', err);
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5 text-left"
        >
            <Input
                label="Username"
                type="text"
                id="usernameField"
                placeholder="Enter a username"
                error={errors.username && errors.username.message}
                {...register('username', {
                    required: 'Username is required',
                    minLength: {
                        value: 3,
                        message: 'Username must be at least 3 characters',
                    },
                    pattern: {
                        value: /^[a-zA-Z0-9_]+$/,
                        message:
                            'Username can only contain letters, numbers, and underscores',
                    },
                })}
            />

            <Input
                label="Email"
                type="email"
                id="emailField"
                placeholder="Enter your email"
                error={errors.email && errors.email.message}
                {...register('email', {
                    required: 'Email is required',
                    pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Please enter a valid email address',
                    },
                })}
            />

            <Input
                label="Password"
                type="password"
                id="passwordField"
                placeholder="Enter a password"
                error={errors.password && errors.password.message}
                {...register('password', {
                    required: 'Password is required',
                    minLength: {
                        value: 8,
                        message: 'Password must be at least 8 characters',
                    },
                    pattern: {
                        value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                        message:
                            'Password must contain at least one uppercase letter, one lowercase letter, and one number',
                    },
                })}
            />

            <Input
                label="Confirm password"
                type="password"
                id="confirmPasswordField"
                placeholder="Confirm your password"
                error={errors.confirmPassword && errors.confirmPassword.message}
                {...register('confirmPassword', {
                    required: 'Please confirm your password',
                    validate: (value) =>
                        value === password || 'Password do not match',
                })}
            />

            {/* Error Message */}
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-md p-3">
                    <p className="text-sm text-red-600">{error}</p>
                </div>
            )}

            <input
                className="p-3 text-white bg-[#2a2a2a] cursor-pointer"
                type="submit"
                value="Register"
            />
        </form>
    );
};

export default RegisterForm;
