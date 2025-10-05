import { Link } from 'react-router-dom';
import RegisterForm from '../components/auth/RegisterForm';

const Register = () => {
    return (
        <article className="py-10">
            <h1>Register</h1>
            <section className="flex flex-col gap-4 justify-self-center bg-[#fff] w-[400px] p-10 mt-10">
                <RegisterForm />
                <p>
                    Alrady have an account? <Link to="/login">Login</Link>
                </p>
            </section>
        </article>
    );
};

export default Register;
