import { Outlet } from 'react-router-dom';
import './App.css';
import Header from './components/header/Header';
import { useEffect } from 'react';
import { useAppDispatch } from './store';
import { initializeAuth } from './store/middleware/authMiddleware';

const App = () => {
    const dispatch = useAppDispatch();

    // initialize auth on mount
    useEffect(() => {
        dispatch(initializeAuth());
    }, [dispatch]);

    return (
        <>
            <Header />
            <main className="py-8">
                <Outlet />
            </main>
        </>
    );
};

export default App;
