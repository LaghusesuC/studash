import React from 'react';

const CourseCard = ({ course }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <h3 className="font-bold text-lg">{course.name}</h3>
      <p className="text-sm text-gray-600">Instructor: {course.instructor}</p>
      <div className="mt-2 flex justify-between items-center">
        <span className="text-sm font-medium">Grade: <span className="text-green-600">{course.grade}</span></span>
        <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500"
            style={{ width: `${course.progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;