import { Link } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';

const Login = () => {
    return (
        <article className="py-10">
            <h1>Login</h1>
            <section className="flex flex-col gap-4 justify-self-center bg-[#fff] w-[400px] p-10 mt-10">
                <LoginForm />
                <p>
                    Don't have an account? <Link to="/register">Register</Link>
                </p>
            </section>
        </article>
    );
};

export default Login;
