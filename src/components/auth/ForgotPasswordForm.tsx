import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import Input from '../formElements/Input';
import { passwordService } from '../../services/auth/passwordService';
import type { ApiError } from '../../types';

interface ForgotPasswordFormData {
    email: string;
}

const ForgotPasswordForm = () => {
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<ForgotPasswordFormData>();

    const onSubmit: SubmitHandler<ForgotPasswordFormData> = async ({
        email,
    }) => {
        try {
            setSuccess(false);
            setError(null);
            setIsLoading(true);

            await passwordService.forgotPassword({ email });

            setSuccess(true);
            reset();
        } catch (err) {
            const apiError = err as ApiError;
            setError(apiError.message || 'Something went wrong');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-5"
            >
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

                <button
                    className="p-3 text-white bg-[#2a2a2a] w-fit cursor-pointer flex items-center gap-5"
                    type="submit"
                    disabled={isLoading}
                >
                    Get new password
                    {isLoading && (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white-600"></div>
                    )}
                </button>
            </form>

            {/* Success message */}
            {success && (
                <div className="bg-green-50 border border-green-200 rounded-md p-3">
                    <p className="text-sm text-green-600">
                        Password reset mail has been sent on your email address!
                    </p>
                </div>
            )}

            {/* error message */}
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-md p-3">
                    <p className="text-sm text-red-600">{error}</p>
                </div>
            )}
        </>
    );
};

export default ForgotPasswordForm;
