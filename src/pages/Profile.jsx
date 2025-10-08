import React from 'react';
import { AuthProvider, useAuth } from '../context/AuthContext.jsx';


const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="p-6 ml-64">
      <h1 className="text-2xl font-bold mb-6">Profile</h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex items-center mb-4">
          <img src={user.avatar} alt="Avatar" className="w-16 h-16 rounded-full mr-4" />
          <div>
            <h2 className="text-xl font-bold">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>
            <p className="text-sm text-gray-500">Role: {user.role}</p>
          </div>
        </div>
        <div className="mt-6">
          <h3 className="font-semibold mb-2">Account Settings</h3>
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;