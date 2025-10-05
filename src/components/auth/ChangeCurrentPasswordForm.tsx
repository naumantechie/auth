import { useForm, type SubmitHandler } from 'react-hook-form';
import Input from '../formElements/Input';
import { passwordService } from '../../services/auth/passwordService';
import { useState } from 'react';
import type { ApiError } from '../../types';

interface ChangeCurrentPasswordFormData {
    newPassword: string;
    oldPassword: string;
}

const ChangeCurrentPasswordForm = () => {
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<ChangeCurrentPasswordFormData>();

    const onSubmit: SubmitHandler<ChangeCurrentPasswordFormData> = async ({
        newPassword,
        oldPassword,
    }) => {
        try {
            setSuccess(false);
            setError(null);
            setIsLoading(true);

            await passwordService.changeCurrentPassword({
                newPassword,
                oldPassword,
            });

            setSuccess(true);
            reset();

            setTimeout(() => setSuccess(false), 5000);
        } catch (err) {
            const apiError = err as ApiError;
            setError(apiError.message || 'Failed to change password');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className='className="flex flex-col gap-5 w-full text-left"'
            >
                <Input
                    label="Old password"
                    type="password"
                    id="oldPasswordField"
                    placeholder="Enter you old password"
                    error={errors.oldPassword && errors.oldPassword.message}
                    disabled={isLoading}
                    {...register('oldPassword', {
                        required: 'Old password is required',
                    })}
                />

                <Input
                    label="New password"
                    type="password"
                    id="newPasswordField"
                    placeholder="Enter new password"
                    error={errors.newPassword && errors.newPassword.message}
                    {...register('newPassword', {
                        required: 'Please confirm your password',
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

                <button
                    className="p-3 text-white bg-[#2a2a2a] cursor-pointer flex m-auto items-center gap-5"
                    type="submit"
                    disabled={isLoading}
                >
                    Submit
                    {isLoading && (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white-600"></div>
                    )}
                </button>
            </form>

            {/* Success message */}
            {success && (
                <div className="bg-green-50 border border-green-200 rounded-md p-3">
                    <p className="text-sm text-green-600">
                        Password changed successfully!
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

export default ChangeCurrentPasswordForm;
