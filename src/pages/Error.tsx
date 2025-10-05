import { useRouteError } from 'react-router-dom';
import Container from '../components/Container';

const ErrorPage = () => {
    const error = useRouteError() as any;

    return (
        <article>
            <Container>
                <div className="min-h-[70vh] flex items-center justify-center">
                    <div className="mx-auto text-center p-6">
                        <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg
                                className="w-8 h-8 text-red-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                                />
                            </svg>
                        </div>

                        <h1 className="text-2xl font-bold text-gray-900 mb-2">
                            Oops! Something went wrong
                        </h1>
                        <p className="text-gray-600 mb-6">
                            {error?.statusText ||
                                error?.message ||
                                'Unknown error'}
                        </p>

                        <div className="space-y-3">
                            <button
                                onClick={() => window.location.reload()}
                                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
                            >
                                Reload Page
                            </button>
                            <a
                                href="/"
                                className="block w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200"
                            >
                                Go to Home
                            </a>
                        </div>
                    </div>
                </div>
            </Container>
        </article>
    );
};

export default ErrorPage;
