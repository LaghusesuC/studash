import React from 'react';
import useDashboardData from '../hooks/useDashboardData';
import CourseCard from '../components/Cards/CourseCard.jsx';

const Courses = () => {
  const data = useDashboardData();

  return (
    <div className="p-6 ml-64">
      <h1 className="text-2xl font-bold mb-6">My Courses</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.courses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default Courses;