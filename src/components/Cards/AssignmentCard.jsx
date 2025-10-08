import React from 'react';

const AssignmentCard = ({ assignment }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'green';
      case 'Pending': return 'yellow';
      case 'Overdue': return 'red';
      default: return 'gray';
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-3">
      <h4 className="font-semibold">{assignment.title}</h4>
      <p className="text-sm text-gray-600">Course: {assignment.course}</p>
      <div className="mt-2 flex justify-between items-center">
        <span className={`text-xs px-2 py-1 rounded-full bg-${getStatusColor(assignment.status)}-100 text-${getStatusColor(assignment.status)}-800`}>
          {assignment.status}
        </span>
        <span className="text-xs text-gray-500">Due: {assignment.due}</span>
      </div>
    </div>
  );
};

export default AssignmentCard;