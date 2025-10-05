import { useForm, type SubmitHandler } from 'react-hook-form';
import { useAuth } from '../../hooks/useAuth';
import type { LoginCredentials } from '../../types';
import Input from '../formElements/Input';
import { Link } from 'react-router-dom';

interface LoginFormData {
    username: string;
    password: string;
}

const LoginForm = () => {
    const { login, error, clearAuthError } = useAuth();
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<LoginFormData>();

    const onSubmit: SubmitHandler<LoginFormData> = async ({
        username,
        password,
    }) => {
        try {
            clearAuthError(); // clear previous errors
            const loginCredentials: LoginCredentials = {
                username,
                password,
            };
            await login(loginCredentials);
            reset(); // clear for on success
        } catch (err) {
            // handled with redux so just logging it in console
            console.log('Failed to login: ', err);
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5 w-full text-left"
        >
            <Input
                label="Username"
                type="text"
                id="usernameField"
                placeholder="Your username"
                error={errors.username && errors.username.message}
                {...register('username', {
                    required: 'Username is required',
                })}
            />

            <Input
                label="Password"
                type={'password'}
                id="passwordField"
                placeholder="Your password"
                error={errors.password && errors.password.message}
                {...register('password', {
                    required: 'Password is required',
                })}
            />

            <Link to="/forgot-password">Forgot password?</Link>

            {/* Error Message */}
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-md p-3">
                    <p className="text-sm text-red-600">{error}</p>
                </div>
            )}

            <input
                className="p-3 text-white bg-[#2a2a2a] cursor-pointer"
                type="submit"
                value="Login"
            />
        </form>
    );
};

export default LoginForm;
