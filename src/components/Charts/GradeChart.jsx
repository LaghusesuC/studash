import React from 'react';

const GradeChart = ({ grades }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="font-bold mb-4">Grade Overview</h3>
      <div className="space-y-3">
        {grades.map((g) => (
          <div key={g.id} className="flex justify-between items-center">
            <span>{g.course}</span>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium">{g.score}/{g.max}</span>
              <span className={`px-2 py-1 rounded-full text-xs ${g.letter === 'A' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {g.letter}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GradeChart;