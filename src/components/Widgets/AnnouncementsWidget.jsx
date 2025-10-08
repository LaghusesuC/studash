import React from 'react';

const AnnouncementsWidget = () => {
  const announcements = [
    { id: 1, title: "Midterm Exam Schedule", content: "Midterms start next week!" },
    { id: 2, title: "Library Hours Extended", content: "Open till 10 PM during finals." },
  ];

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="font-bold mb-3">Announcements</h3>
      <ul className="space-y-2">
        {announcements.map((a) => (
          <li key={a.id} className="p-2 bg-gray-50 rounded">
            <strong>{a.title}</strong>
            <p className="text-sm text-gray-600 mt-1">{a.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AnnouncementsWidget;