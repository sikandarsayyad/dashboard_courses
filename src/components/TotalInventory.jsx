import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from 'recharts';

const inventoryData = [
  { name: 'Used', value: 170 },
  { name: 'Available', value: 330 },
];

const COLORS = ['#0000FF', '#E39DE3'];

const TotalInventory = () => {
  const totalInventory = inventoryData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="bg-white p-6 rounded-lg w-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Total Inventory</h2>
        <button className="border text-sm px-2 py-1 rounded-lg bg-gray-100">This Month ▾</button>
      </div>
      <div className="flex flex-col items-center">
        <div className="text-center mb-2">
          <h3 className="text-md font-semibold">Inventory {totalInventory}</h3>
        </div>
        <ResponsiveContainer width={180} height={180}>
          <PieChart>
            <Pie
              data={inventoryData}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
            >
              {inventoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} cornerRadius={50} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-600"></span>
            <p className="text-sm">Used <strong>170</strong></p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-pink-300"></span>
            <p className="text-sm">Available <strong>330</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TotalInventory;
