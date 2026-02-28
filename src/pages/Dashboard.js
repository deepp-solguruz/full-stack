import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="mt-2 text-gray-600">
          Here's what's happening with your account today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile</h3>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">
              <span className="font-medium">Name:</span> {user?.firstName} {user?.lastName}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium">Email:</span> {user?.email}
            </p>
          </div>
        </div>

        {/* Orders Card */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Orders</h3>
          <p className="text-sm text-gray-500">No orders yet</p>
          <button className="mt-4 btn-primary text-sm">
            Start Shopping
          </button>
        </div>

        {/* Account Settings Card */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Settings</h3>
          <div className="space-y-2">
            <button className="block w-full text-left text-sm text-primary-600 hover:text-primary-700">
              Update Profile
            </button>
            <button className="block w-full text-left text-sm text-primary-600 hover:text-primary-700">
              Change Password
            </button>
            <button className="block w-full text-left text-sm text-primary-600 hover:text-primary-700">
              Notification Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;