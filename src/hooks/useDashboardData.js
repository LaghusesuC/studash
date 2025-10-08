import { useState, useEffect } from 'react';

const useDashboardData = () => {
  const [data, setData] = useState({
    stats: {
      totalCourses: 5,
      assignmentsDue: 3,
      attendance: 92,
      averageGrade: 87
    },
    courses: [
      { id: 1, name: "Mathematics", instructor: "Dr. Smith", grade: "A", progress: 85 },
      { id: 2, name: "Physics", instructor: "Prof. Lee", grade: "B+", progress: 70 },
      { id: 3, name: "Chemistry", instructor: "Dr. Brown", grade: "A-", progress: 90 },
    ],
    assignments: [
      { id: 1, title: "Algebra Homework", course: "Mathematics", due: "2025-04-10", status: "Pending" },
      { id: 2, title: "Lab Report", course: "Physics", due: "2025-04-15", status: "Completed" },
      { id: 3, title: "Chemical Reactions Quiz", course: "Chemistry", due: "2025-04-20", status: "Overdue" },
    ],
    grades: [
      { id: 1, course: "Mathematics", score: 92, max: 100, letter: "A" },
      { id: 2, course: "Physics", score: 85, max: 100, letter: "B+" },
      { id: 3, course: "Chemistry", score: 88, max: 100, letter: "A-" },
    ],
    schedule: [
      { time: "9:00 AM", course: "Mathematics", room: "Room 101" },
      { time: "11:00 AM", course: "Physics", room: "Lab B" },
      { time: "2:00 PM", course: "Chemistry", room: "Room 203" },
    ]
  });

  // Simulate async data fetch
  useEffect(() => {
    const timer = setTimeout(() => {
      // You could fetch real data here
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return data;
};

export default useDashboardData;