import React from 'react';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow-md h-16 flex items-center justify-between px-6">
      <h2 className="text-xl font-semibold text-gray-800">Welcome, {user?.name}</h2>
      <div className="flex items-center space-x-4">
        <img
          src={user?.avatar}
          alt="Avatar"
          className="w-8 h-8 rounded-full"
        />
        <button
          onClick={logout}
          className="text-sm text-gray-600 hover:text-red-500 font-medium"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;