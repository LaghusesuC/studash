import React from 'react';

const ScheduleWidget = ({ schedule }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="font-bold mb-3">Today's Schedule</h3>
      <ul className="space-y-2">
        {schedule.map((item, idx) => (
          <li key={idx} className="p-2 bg-gray-50 rounded flex justify-between">
            <span>{item.time}</span>
            <span className="font-medium">{item.course}</span>
            <span className="text-sm text-gray-500">{item.room}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ScheduleWidget;