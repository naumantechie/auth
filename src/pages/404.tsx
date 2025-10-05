import { Link } from 'react-router-dom';

const Page404 = () => {
    return (
        <div className="text-center py-16">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
            <p className="text-gray-600">Page not found</p>
            <p>
                Take me <Link to="/">Home</Link>
            </p>
        </div>
    );
};

export default Page404;
