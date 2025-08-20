import React from 'react';
import { Task } from './Task';

interface Task {
  text: string;
  percentage: number;
  startDate: string;
  endDate: string;
}

interface SwimlaneProps {
  lane: {
    name: string;
    color: string;
    tasks: Task[];
  };
  startDate: Date;
  endDate: Date;
}

export const Swimlane: React.FC<SwimlaneProps> = ({ lane, startDate, endDate }) => {
  const totalDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (24 * 60 * 60 * 1000));
  const containerWidth = `calc(100% - 96px)`; // Account for lane label width

  const calculateTaskPosition = (taskStartDate: string, taskEndDate: string) => {
    const taskStart = new Date(taskStartDate);
    const taskEnd = new Date(taskEndDate);

    const daysSinceStart = Math.floor((taskStart.getTime() - startDate.getTime()) / (24 * 60 * 60 * 1000));
    const taskDuration = Math.ceil((taskEnd.getTime() - taskStart.getTime()) / (24 * 60 * 60 * 1000)) + 1;

    const leftPercentage = (daysSinceStart / totalDays) * 100;
    const widthPercentage = (taskDuration / totalDays) * 100;

    return { left: `${leftPercentage}%`, width: `${widthPercentage}%` };
  };

  return (
    <section className="flex w-full h-[240px] border-b border-solid border-[#ededf1] p-1">
      <div
        className="flex items-center justify-center h-full w-[72px] p-3 rounded-sm"
        style={{ background: lane.color }}
      >
        <span className="rotate-[-90deg]">{lane.name}</span>
      </div>
      <div className="relative w-full h-full">
        {lane.tasks.map((task, index) => {
          const position = calculateTaskPosition(task.startDate, task.endDate);
          return (
            <Task
              key={index}
              index={index}
              color={lane.color}
              text={task.text}
              percentage={task.percentage}
              style={{
                position: 'absolute',
                left: position.left,
                width: position.width,
                top: `${index * 60 + 10}px`,
                height: '40px'
              }}
            />
          );
        })}
        <button className="absolute bottom-1 right-1 bg-[#ccc] px-3 py-1 rounded-sm">New</button>
      </div>
    </section>
  );
};
