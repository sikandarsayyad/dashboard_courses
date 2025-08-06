import React from 'react';

const orders = [
  { id: '#SIMORD123', date: 'Aug 10, 2023', customer: 'Norah Queen', course: 'CISRS Basic Scaffold Inspection', instructor: 'Ahmed Ali', status: 'Active' },
  { id: '#SIMORD456', date: 'Aug 15, 2023', customer: 'John Smith', course: 'Advanced Scaffold Training', instructor: 'Sara Khan', status: 'Completed' },
  { id: '#SIMORD789', date: 'Aug 18, 2023', customer: 'David Miller', course: 'Safety Harness Training', instructor: 'Mohammed Usman', status: 'Canceled' },
  { id: '#SIMORD101', date: 'Aug 20, 2023', customer: 'Emma Wilson', course: 'PASMA Tower Training', instructor: 'Ahmed Ali', status: 'Active' },
  { id: '#SIMORD112', date: 'Aug 22, 2023', customer: 'James Johnson', course: 'CISRS Advanced Inspection', instructor: 'Sara Khan', status: 'Active' },
];

const statusColors = {
  Active: 'bg-green-100 text-green-700',
  Completed: 'bg-blue-100 text-blue-700',
  Canceled: 'bg-red-100 text-red-700',
};

const RecentOrders = () => {
  return (
    <div className="bg-white rounded-lg p-6">
      <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="text-gray-500 text-left">
            <tr>
              <th className="py-2 pr-4">Order</th>
              <th className="py-2 pr-4">Date</th>
              <th className="py-2 pr-4">Customer</th>
              <th className="py-2 pr-4">Course</th>
              <th className="py-2 pr-4">Instructor</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {orders.map((order, index) => (
              <tr key={index} className="border-t">
                <td className="py-3 pr-4">{order.id}</td>
                <td className="py-3 pr-4">{order.date}</td>
                <td className="py-3 pr-4">{order.customer}</td>
                <td className="py-3 pr-4 truncate max-w-xs">{order.course}</td>
                <td className="py-3 pr-4">{order.instructor}</td>
                <td className="py-3">
                  <span className={`px-3 py-1 text-xs rounded-full font-medium ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrders;
