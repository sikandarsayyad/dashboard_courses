import React from 'react';
import { CubeIcon } from '@heroicons/react/24/outline';

const TotalBookings = () => {
  return (
    <div className="bg-white border-none rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Total Booking Stats</h2>
      <div className="grid grid-cols-2 gap-4">
        {[...Array(4)].map((_, index) => (
          <div key={index} className="bg-gray-50 border-none rounded-lg p-4 shadow-sm">
            <div className="bg-blue-100 p-2 rounded-full w-fit">
              <CubeIcon className="h-4 w-4 text-blue-500" />
            </div>
            <div className="text-gray-600 mt-2">Total Bookings</div>
            <div className="text-2xl font-bold">300</div>
            <div className="flex items-center space-x-1 mt-1">
              <span className="text-green-600 font-medium bg-green-100 px-2 py-0.5 rounded text-sm">20</span>
              <span className="text-sm text-gray-500">Bookings this week</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TotalBookings;