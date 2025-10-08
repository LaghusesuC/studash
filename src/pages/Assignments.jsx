import React from 'react';
import useDashboardData from '../hooks/useDashboardData';
import AssignmentCard from '../components/Cards/AssignmentCard';

const Assignments = () => {
  const data = useDashboardData();

  return (
    <div className="p-6 ml-64">
      <h1 className="text-2xl font-bold mb-6">Assignments</h1>
      <div className="space-y-4">
        {data.assignments.map(assignment => (
          <AssignmentCard key={assignment.id} assignment={assignment} />
        ))}
      </div>
    </div>
  );
};

export default Assignments;