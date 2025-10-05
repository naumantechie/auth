import { Link } from 'react-router-dom';
import ForgotPasswordForm from '../components/auth/ForgotPasswordForm';

const ForgotPassword = () => {
    return (
        <article className="py-10">
            <h1>Forgot Password</h1>
            <section className="flex flex-col gap-4 justify-self-center bg-[#fff] w-[400px] p-10 mt-10 text-left">
                <div>
                    <p className="text-gray-600 mt-2">
                        No worries! Enter your email and we'll send you reset
                        instructions.
                    </p>
                </div>
                <ForgotPasswordForm />
                <Link to="/login">Go back to Login</Link>
            </section>
        </article>
    );
};

export default ForgotPassword;
