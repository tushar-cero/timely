import { is } from 'drizzle-orm';
import React, { memo } from 'react';

interface ITimeIndicator {
  startDate: Date;
  endDate: Date;
}

export const TimeIndicator = memo((props: ITimeIndicator): JSX.Element => {
  const { startDate, endDate } = props;

  const getDayShort = (date: Date) => {
    return ['S', 'M', 'T', 'W', 'T', 'F', 'S'][date.getDay()];
  };

  const calendarDays = [];
  let currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    calendarDays.push({
      day: getDayShort(currentDate),
      date: currentDate.getDate().toString().padStart(2, '0'),
      isHighlighted: currentDate.toDateString() === new Date().toDateString()
    });
    currentDate.setDate(currentDate.getDate() + 1);
  }

  return (
    <section className="flex items-start w-full text-xs bg-[#fafbfc]">
      <div className="w-24 h-8" />

      {calendarDays.map((dayData, index) => (
        <div
          key={`calendar-day-${index}`}
          className={`flex min-w-7 flex-1 justify-center items-center p-2 ${
            dayData.isHighlighted ? 'text-[#0051c3]' : 'text-[#24252d]'
          }`}
        >
          <div className="w-3 font-medium">{dayData.day}</div>
          <div className="w-4 font-semibold">{dayData.date}</div>
        </div>
      ))}
    </section>
  );
});
