import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import {
    HomeIcon,
    UserIcon,
    Cog8ToothIcon,
    ArrowRightStartOnRectangleIcon,
} from '@heroicons/react/24/solid';

interface SidebarItem {
    path: string;
    label: string;
    icon: React.ReactNode;
}

const DashboardLayout = () => {
    const { user, logout, isLoading } = useAuth();

    const sidebarItems: SidebarItem[] = [
        {
            path: '/dashboard',
            label: 'Overview',
            icon: <HomeIcon width={20} />,
        },
        {
            path: '/dashboard/profile',
            label: 'Profile',
            icon: <UserIcon width={20} />,
        },
        {
            path: '/dashboard/settings',
            label: 'Settings',
            icon: <Cog8ToothIcon width={20} />,
        },
    ];

    const handleLogout = async () => {
        await logout();
    };

    return (
        <div className="flex min-h-[70vh] bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-lg">
                <div className="flex flex-col h-full">
                    {/* User Info Header */}
                    <div className="p-6 border-b border-gray-200 text-left">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                <span className="text-xl font-semibold text-blue-600">
                                    {user?.username.charAt(0).toUpperCase()}
                                </span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="text-sm font-semibold text-gray-900 truncate">
                                    {user?.username}
                                </h3>
                                <p className="text-xs text-gray-500 truncate">
                                    {user?.email}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Links - Using NavLink for automatic active state */}
                    <nav className="flex-1 p-4 space-y-1">
                        {sidebarItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/dashboard'}
                                className={({ isActive }) =>
                                    `w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                                        isActive
                                            ? 'bg-blue-50 text-blue-700'
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`
                                }
                            >
                                {item.icon}
                                <span className="font-medium">
                                    {item.label}
                                </span>
                            </NavLink>
                        ))}
                    </nav>

                    {/* Logout Button */}
                    <div className="p-4 border-t border-gray-200">
                        <button
                            onClick={handleLogout}
                            disabled={isLoading}
                            className="w-full flex items-center justify-center space-x-2 px-4 py-3 text-white rounded-lg hover:bg-red-100 transition-colors disabled:opacity-50"
                        >
                            <ArrowRightStartOnRectangleIcon width={20} />
                            <span className="font-medium">
                                {isLoading ? 'Logging out...' : 'Logout'}
                            </span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area - Outlet renders nested routes */}
            <main className="flex-1 p-8">
                <div className="max-w-4xl mx-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
