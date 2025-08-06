import React from 'react';

const instructors = [
  { name: 'Dianne Russell', email: 'diannerussell@gmail.com', location: 'Abu Dhabi', avatar: 'https://i.pravatar.cc/100?img=1' },
  { name: 'Jenny Wilson', email: 'diannerussell@gmail.com', location: 'Sharjah', avatar: 'https://i.pravatar.cc/100?img=2' },
];

const InstructorData = () => {
  return (
    <div className="bg-white rounded-lg p-6">
      <h2 className="text-lg font-semibold mb-4">Instructors</h2>
      <ul className="space-y-4">
        {instructors.map((inst, index) => (
          <li key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={inst.avatar} alt={inst.name} className="w-10 h-10 rounded-full" />
              <div>
                <p className="font-medium text-sm">{inst.name}</p>
                <p className="text-gray-500 text-sm">{inst.email}</p>
              </div>
            </div>
            <p className="text-sm text-gray-700">{inst.location}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InstructorData;