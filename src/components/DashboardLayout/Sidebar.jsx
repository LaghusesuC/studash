import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="w-64 bg-white h-screen fixed left-0 top-0 shadow-md">
      <div className="p-6">
        <h1 className="text-xl font-bold text-blue-600">Student Dashboard</h1>
      </div>
      <nav className="mt-6">
        <ul className="space-y-2 px-4">
          <li>
            <Link to="/dashboard" className="block p-2 rounded hover:bg-blue-50 text-gray-700 font-medium">
              🏠 Dashboard
            </Link>
          </li>
          <li>
            <Link to="/courses" className="block p-2 rounded hover:bg-blue-50 text-gray-700 font-medium">
              📘 Courses
            </Link>
          </li>
          <li>
            <Link to="/assignments" className="block p-2 rounded hover:bg-blue-50 text-gray-700 font-medium">
              📝 Assignments
            </Link>
          </li>
          <li>
            <Link to="/grades" className="block p-2 rounded hover:bg-blue-50 text-gray-700 font-medium">
              📊 Grades
            </Link>
          </li>
          <li>
            <Link to="/profile" className="block p-2 rounded hover:bg-blue-50 text-gray-700 font-medium">
              👤 Profile
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;