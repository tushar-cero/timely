import React, { memo } from 'react';

import { TimeIndicator } from '../components/TimeIndicator';
import { Swimlane } from '../components/Swimlane';

export const Home = memo((): JSX.Element => {
  const startDate = new Date();
  const endDate = new Date(Date.now() + 10 * 24 * 60 * 60 * 1000);

  const numDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (24 * 60 * 60 * 1000));
  const gridBars = Array.from({ length: numDays + 1 }, (_, index) => ({
    key: `bar-${index}`
  }));

  // Adjust all task dates to fit between startDate and endDate
  const objSwimlanes = [
    {
      name: 'Design',
      color: '#FF5733',
      tasks: [
        {
          text: 'Create Wireframes',
          percentage: 40,
          startDate: startDate.toISOString().slice(0, 10),
          endDate: new Date(startDate.getTime() + 4 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
        },
        {
          text: 'Review UX Flow',
          percentage: 20,
          startDate: new Date(startDate.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
          endDate: new Date(startDate.getTime() + 6 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
        }
      ]
    },
    {
      name: 'Development',
      color: '#33C1FF',
      tasks: [
        {
          text: 'Set Up Backend',
          percentage: 60,
          startDate: new Date(startDate.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
          endDate: new Date(startDate.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
        },
        {
          text: 'Implement Frontend',
          percentage: 30,
          startDate: new Date(startDate.getTime() + 9 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
          endDate: endDate.toISOString().slice(0, 10)
        }
      ]
    },
    {
      name: 'Testing',
      color: '#28A745',
      tasks: [
        {
          text: 'Unit Testing',
          percentage: 50,
          startDate: new Date(startDate.getTime() + 11 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
          endDate: new Date(startDate.getTime() + 15 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
        },
        {
          text: 'Bug Fixing',
          percentage: 25,
          startDate: new Date(startDate.getTime() + 16 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
          endDate: new Date(startDate.getTime() + 19 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
        }
      ]
    }
  ];

  return (
    <>
      <header className="flex items-center p-4 w-full bg-transparent text-2xl font-semibold">Timely</header>
      <TimeIndicator startDate={startDate} endDate={endDate} />

      <article
        style={{ height: 'calc(100dvh - 96px)' }}
        className="bg-[linear-gradient(180deg,rgba(250,251,252,1)_0%,rgba(255,255,255,1)_50%,rgba(250,251,252,1)_100%)] overflow-auto"
      >
        <div
          dir="rtl"
          style={{ height: 'calc(100dvh - 96px)' }}
          className="absolute bottom-0 left-0 flex justify-around items-start w-full pl-[96px]"
        >
          {gridBars.map(({ key }) => (
            <div key={key} className="w-1 h-full border-s border-[#f9f5f5]" />
          ))}
        </div>
        <div style={{ zIndex: 5 }} className="overflow-auto h-full">
          {objSwimlanes.map((lane, index) => (
            <Swimlane key={index} lane={lane} startDate={startDate} endDate={endDate} />
          ))}
        </div>
      </article>
    </>
  );
});
