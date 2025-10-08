import React from 'react';
import { Link } from 'react-router-dom';

const QuickActionsWidget = () => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="font-bold mb-3">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-2">
        <Link to="/assignments" className="p-3 bg-blue-50 text-blue-700 rounded text-center text-sm font-medium hover:bg-blue-100">
          View Assignments
        </Link>
        <Link to="/grades" className="p-3 bg-green-50 text-green-700 rounded text-center text-sm font-medium hover:bg-green-100">
          Check Grades
        </Link>
        <Link to="/courses" className="p-3 bg-purple-50 text-purple-700 rounded text-center text-sm font-medium hover:bg-purple-100">
          Browse Courses
        </Link>
        <Link to="/profile" className="p-3 bg-yellow-50 text-yellow-700 rounded text-center text-sm font-medium hover:bg-yellow-100">
          Edit Profile
        </Link>
      </div>
    </div>
  );
};

export default QuickActionsWidget;