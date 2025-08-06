import React from 'react';
import { MdOutlinePeople } from 'react-icons/md';
import { TbBadge4K } from 'react-icons/tb';

const CertificationsData = () => {
  return (
    <div className="rounded-lg w-full grid grid-cols-1 gap-3 h-full">
      <div className="bg-white w-full h-auto border border-gray-200 p-5 rounded">
        <div className='flex items-center justify-start gap-3'>
          <TbBadge4K className='text-blue-400 text-2xl' />
          <p className="text-lg font-semibold ">Certificates Yet To Apply</p>
        </div>

        <h1 className='text-3xl font-bold'>32</h1>
      </div>
      <div className="bg-white w-full h-auto border border-gray-200 p-5 rounded">
        <div className='flex items-center justify-start gap-3'>
          <MdOutlinePeople className='text-red-500 text-2xl' />
          <p className="text-lg font-semibold">Certificates Yet To Print</p>

        </div>
        <h1 className='text-3xl font-bold'>42</h1>

      </div >
      <div className="bg-white w-full h-auto border border-gray-200 p-5 rounded">
        <div className='flex items-center justify-start gap-3'>
          <MdOutlinePeople className='text-green-500 text-2xl' />
          <p className="text-lg font-semibold">Certificates Yet To Apply</p>
        </div>

        <h1 className='text-3xl font-bold'>12</h1>
      </div>
    </div>
  );
};

export default CertificationsData;