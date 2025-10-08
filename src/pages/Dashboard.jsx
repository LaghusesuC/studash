import React from 'react';
import useDashboardData from '../hooks/useDashboardData'; // ✅ default import
import StatCard from '../components/Cards/StatCard.jsx';
import GradeChart from '../components/Charts/GradeChart.jsx';
import AttendanceChart from '../components/Charts/AttendanceChart.jsx';
import AnnouncementsWidget from '../components/Widgets/AnnouncementsWidget.jsx';
import QuickActionsWidget from '../components/Widgets/QuickActionsWidget.jsx';
import ScheduleWidget from '../components/Widgets/ScheduleWidget.jsx';

const Dashboard = () => {
  const data = useDashboardData(); // ✅ now works

  return (
    <div className="p-6 ml-64">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <StatCard title="Total Courses" value={data.stats.totalCourses} icon="📚" color="blue" />
        <StatCard title="Assignments Due" value={data.stats.assignmentsDue} icon="📝" color="orange" />
        <StatCard title="Attendance" value={`${data.stats.attendance}%`} icon="✅" color="green" />
        <StatCard title="Average Grade" value={data.stats.averageGrade} icon="📈" color="purple" />
      </div>

      {/* Charts & Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <GradeChart grades={data.grades} />
          <AttendanceChart attendance={data.stats.attendance} />
        </div>
        <div className="space-y-6">
          <AnnouncementsWidget />
          <QuickActionsWidget />
          <ScheduleWidget schedule={data.schedule} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;