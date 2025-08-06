import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

const Calendar = () => {
  return (
    <div className="bg-white border-none rounded-lg p-6 ">
      <h1 className="text-xl font-semibold mb-4">Instructor Wise Course Booking</h1>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay',
        }}
        height="auto"
        events={[
          { title: 'Design Conference', date: '2023-11-01', color: '#facc15' },
          { title: 'Awwwards Conference', date: '2023-11-18', color: '#e9d5ff' },
          { title: 'Glastonbury Festival', date: '2023-11-26', color: '#bbf7d0' },
        ]}
      />
    </div>
  );
};

export default Calendar;