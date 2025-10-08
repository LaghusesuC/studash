import React from 'react';
import useDashboardData from '../hooks/useDashboardData';
import GradeChart from '../components/Charts/GradeChart.jsx';

const Grades = () => {
  const data = useDashboardData();

  return (
    <div className="p-6 ml-64">
      <h1 className="text-2xl font-bold mb-6">My Grades</h1>
      <GradeChart grades={data.grades} />
    </div>
  );
};

export default Grades;