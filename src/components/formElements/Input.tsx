import { useState } from 'react';

interface InputProps {
    label: string;
    type: string;
    id: string;
    placeholder: string;
    error: string | undefined;
}

const Input = ({
    label = '',
    type = 'text',
    id = '',
    placeholder = '',
    error = '',
    ...props
}: InputProps) => {
    const [showPassword, setShowPassword] = useState(false);
    return (
        <div className="flex flex-col">
            <label htmlFor={id}>{label}</label>
            <input
                className={`border p-2 mt-2 focus:outline-none ${
                    error && 'border-red-300'
                }`}
                type={showPassword ? 'text' : type}
                id={id}
                placeholder={placeholder}
                {...props}
            />
            {type === 'password' && (
                <button
                    type="button"
                    onClick={() => setShowPassword((prev: boolean) => !prev)}
                    className="w-fit !bg-transparent underline !border-none !outline-none !p-0"
                >
                    {showPassword ? 'Hide password' : 'Show password'}
                </button>
            )}
            {error && <span className="text-red-300">{error}</span>}
        </div>
    );
};

export default Input;
