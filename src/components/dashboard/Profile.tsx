import {
    CheckBadgeIcon,
    ExclamationTriangleIcon,
    UserIcon,
} from '@heroicons/react/24/outline';
import { useAuth } from '../../hooks/useAuth';

const Profile = () => {
    const { user } = useAuth();

    return (
        <section className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
                <p className="text-gray-600 mt-1">
                    Manage your account information
                </p>
            </div>

            {/* Profile Information Card */}
            <div className="bg-white rounded-lg shadow-md p-6 text-left">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex gap-1 items-center">
                    <UserIcon width={18} />
                    <span>Account Information</span>
                </h2>
                <div className="space-y-3">
                    <div>
                        <label className="text-sm font-medium text-gray-500">
                            Username
                        </label>
                        <p className="text-gray-900 font-medium">
                            {user?.username}
                        </p>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-500">
                            Email
                        </label>
                        <p className="text-gray-900">{user?.email}</p>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-500">
                            Account ID
                        </label>
                        <p className="text-gray-600 text-sm font-mono">
                            {user?._id}
                        </p>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-500">
                            Email Status
                        </label>
                        <div className="flex items-center">
                            {user?.isEmailVerified ? (
                                <>
                                    <CheckBadgeIcon
                                        width={16}
                                        className="text-green-600"
                                    />
                                    <span className="text-green-600 text-sm">
                                        Verified
                                    </span>
                                </>
                            ) : (
                                <>
                                    <ExclamationTriangleIcon
                                        width={16}
                                        className="text-yellow-600"
                                    />
                                    <span className="text-yellow-600 text-sm ml-1">
                                        Pending Verification - Verifiaction
                                        email has been sent to you given email
                                        address.
                                    </span>
                                </>
                            )}
                        </div>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-500">
                            Member Since
                        </label>
                        <p className="text-gray-600 text-sm">
                            {user?.createdAt
                                ? new Date(user.createdAt).toLocaleDateString()
                                : 'N/A'}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Profile;
