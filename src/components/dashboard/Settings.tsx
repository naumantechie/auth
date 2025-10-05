import { LockClosedIcon } from '@heroicons/react/24/outline';
import ChangeCurrentPasswordForm from '../auth/ChangeCurrentPasswordForm';

const Settings = () => {
    return (
        <section className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
                <p className="text-gray-600 mt-1">
                    Manage your account preferences and security
                </p>
            </div>

            {/* Password & Security Card */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6 flex gap-1 items-center">
                    <LockClosedIcon width={22} />
                    <span>Password & Security</span>
                </h2>

                <div className="space-y-4">
                    {/* Change Password */}
                    <div className="flex flex-col justify-between gap-5 py-4 border-b border-gray-100 text-left">
                        <div>
                            <h3 className="font-medium text-gray-900">
                                Change Password
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">
                                Update your password to keep your account secure
                            </p>
                        </div>
                        <ChangeCurrentPasswordForm />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Settings;
