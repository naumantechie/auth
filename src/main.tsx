import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { Provider } from 'react-redux';
import { store } from './store/index.ts';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/Home.tsx';
import Register from './pages/Register.tsx';
import Login from './pages/Login.tsx';
import Dashboard from './pages/Dashboard.tsx';
import AuthRedirect from './components/auth/AuthRedirect.tsx';
import ProtectedRoute from './components/auth/ProtectedRoute.tsx';
import Page404 from './pages/404.tsx';
import ErrorPage from './pages/Error.tsx';
import Profile from './components/dashboard/Profile.tsx';
import Settings from './components/dashboard/Settings.tsx';
import DashboardOverview from './components/dashboard/DashboardOverview.tsx';
import ForgotPassword from './pages/ForgotPassword.tsx';

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        errorElement: <ErrorPage />,
        children: [
            { path: '/', element: <Home /> },
            {
                path: '/register',
                element: (
                    <AuthRedirect>
                        <Register />
                    </AuthRedirect>
                ),
            },
            {
                path: '/login',
                element: (
                    <AuthRedirect>
                        <Login />
                    </AuthRedirect>
                ),
            },
            {
                path: '/forgot-password',
                element: <ForgotPassword />,
            },
            {
                path: '/dashboard',
                element: (
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                ),
                children: [
                    {
                        index: true,
                        element: <DashboardOverview />,
                    },
                    { path: 'profile', element: <Profile /> },
                    { path: 'settings', element: <Settings /> },
                ],
            },
            {
                path: '*',
                element: <Page404 />,
            },
        ],
    },
]);

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Provider store={store}>
            <RouterProvider router={router} />
        </Provider>
    </StrictMode>
);
