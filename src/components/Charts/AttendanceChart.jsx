import React from 'react';

const AttendanceChart = ({ attendance }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="font-bold mb-4">Attendance</h3>
      <div className="flex items-center">
        <div className="w-20 h-20 rounded-full border-4 border-blue-500 flex items-center justify-center">
          <span className="text-xl font-bold">{attendance}%</span>
        </div>
        <div className="ml-4">
          <p className="text-sm text-gray-600">Present</p>
        </div>
      </div>
    </div>
  );
};

export default AttendanceChart;
