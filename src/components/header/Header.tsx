import { Link, NavLink } from 'react-router-dom';
import Container from '../Container';
import { useAuth } from '../../hooks/useAuth';
import AccountDropdown from './AccountDropdown';

const Header = () => {
    const { isAuthenticated } = useAuth();

    return (
        <header>
            <Container>
                <div className="flex justify-between">
                    <div>
                        <Link to="/">MyApp</Link>
                    </div>
                    <nav className="header-nav flex gap-3">
                        {isAuthenticated ? (
                            <AccountDropdown />
                        ) : (
                            <>
                                <NavLink to="/login">Login</NavLink>
                                <NavLink to="/register">Register</NavLink>
                            </>
                        )}
                    </nav>
                </div>
            </Container>
        </header>
    );
};

export default Header;
