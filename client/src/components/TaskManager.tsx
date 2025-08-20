import { ArrowRightIcon, CalendarIcon, PlusIcon, Trash2Icon } from 'lucide-react';
import React from 'react';

const laneData = [
  {
    id: 1,
    color: '#0e9895',
    colorClass: 'bg-[#0e9895]',
    textColorClass: 'text-[#0e9895]',
    tasks: [
      {
        id: 1,
        name: 'Task 1',
        description: 'ex: Product management',
        hours: '10',
        startDate: 'mm/dd/yyyy',
        endDate: 'mm/dd/yyyy'
      },
      {
        id: 2,
        name: 'Task 2',
        description: 'ex: Product management',
        hours: '10',
        startDate: 'mm/dd/yyyy',
        endDate: 'mm/dd/yyyy'
      },
      {
        id: 3,
        name: 'Task 3',
        description: 'ex: Product management',
        hours: '10',
        startDate: 'mm/dd/yyyy',
        endDate: 'mm/dd/yyyy'
      }
    ]
  },
  {
    id: 2,
    color: '#da1e4e',
    colorClass: 'bg-[#da1e4e]',
    textColorClass: 'text-[#da1e4e]',
    tasks: [
      {
        id: 1,
        name: 'Task 1',
        description: 'ex: Product management',
        hours: '10',
        startDate: 'mm/dd/yyyy',
        endDate: 'mm/dd/yyyy'
      },
      {
        id: 2,
        name: 'Task 2',
        description: 'ex: Product management',
        hours: '10',
        startDate: 'mm/dd/yyyy',
        endDate: 'mm/dd/yyyy'
      },
      {
        id: 3,
        name: 'Task 3',
        description: 'ex: Product management',
        hours: '10',
        startDate: 'mm/dd/yyyy',
        endDate: 'mm/dd/yyyy'
      }
    ]
  }
];

export const TaskManager = (): JSX.Element => {
  return (
    <div className="flex w-full max-w-[400px] h-[832px] items-center gap-2.5 p-2 bg-white">
      <div className="flex flex-col items-start flex-1 self-stretch bg-white rounded-lg overflow-hidden border border-solid border-[#ededf1] shadow-shadow-l">
        <div className="flex items-center justify-between px-4 py-3 w-full bg-[#fafbfc]">
          <div className="inline-flex gap-2 items-center">
            <div className="inline-flex items-center justify-center gap-1 p-1 bg-[#e6eef9] rounded-[60px]">
              <ArrowRightIcon className="w-4 h-4" />
            </div>
          </div>

          <button className="inline-flex items-center justify-center gap-1 px-3 py-2 bg-[#0051c3] rounded h-auto">
            <img className="w-4 h-4" alt="Left icon" src="/figmaAssets/left-icon-1.svg" />
            <span className="font-body-strong font-[number:var(--body-strong-font-weight)] text-white text-[length:var(--body-strong-font-size)] tracking-[var(--body-strong-letter-spacing)] leading-[var(--body-strong-line-height)] [font-style:var(--body-strong-font-style)]">
              Lane
            </span>
          </button>
        </div>

        <div className="flex-1 w-full overflow-auto">
          <div className="flex flex-col items-start gap-4 px-4 py-6">
            {laneData.map((lane, laneIndex) => (
              <div key={lane.id} className="flex flex-col items-start gap-4 w-full">
                <div className="flex items-center gap-2 w-full">
                  <div className="w-6 h-6 flex items-center justify-center">
                    <div
                      className={`w-[18px] h-[18px] ${lane.colorClass} rounded-[9px] border border-solid border-white`}
                    />
                  </div>

                  <div className="flex flex-col items-start gap-1 flex-1">
                    <input
                      defaultValue="ex: Product management"
                      className="flex items-center gap-1 px-3 py-2 w-full bg-[#fafbfc] rounded border border-solid border-[#ededf1] font-body font-[number:var(--body-font-weight)] text-[#8b90a5] text-[length:var(--body-font-size)] tracking-[var(--body-letter-spacing)] leading-[var(--body-line-height)] [font-style:var(--body-font-style)]"
                    />
                  </div>
                </div>

                <div className="flex flex-col items-start gap-2 w-full">
                  {lane.tasks.map((task, taskIndex) => (
                    <div key={task.id} className="flex flex-col items-start gap-1 w-full">
                      <div
                        className={`font-caption-strong font-[number:var(--caption-strong-font-weight)] ${lane.textColorClass} text-[length:var(--caption-strong-font-size)] tracking-[var(--caption-strong-letter-spacing)] leading-[var(--caption-strong-line-height)] [font-style:var(--caption-strong-font-style)]`}
                      >
                        {task.name}
                      </div>

                      <div className="items-center gap-2 flex w-full">
                        <div className="flex flex-col items-start gap-1 flex-1">
                          <input
                            defaultValue={task.description}
                            className="flex items-center gap-1 px-3 py-2 w-full bg-[#fafbfc] rounded border border-solid border-[#ededf1] font-body font-[number:var(--body-font-weight)] text-[#8b90a5] text-[length:var(--body-font-size)] tracking-[var(--body-letter-spacing)] leading-[var(--body-line-height)] [font-style:var(--body-font-style)]"
                          />
                        </div>

                        <div className="flex flex-col w-20 items-start gap-1">
                          <div className="flex items-center gap-1 px-3 py-2 w-full bg-[#fafbfc] rounded border border-solid border-[#ededf1]">
                            <input
                              defaultValue={task.hours}
                              className="flex-1 border-0 bg-transparent p-0 font-body font-[number:var(--body-font-weight)] text-[#8b90a5] text-[length:var(--body-font-size)] tracking-[var(--body-letter-spacing)] leading-[var(--body-line-height)] [font-style:var(--body-font-style)]"
                            />
                            <img className="w-4 h-4" alt="Frame" src="/figmaAssets/frame.svg" />
                          </div>
                        </div>
                      </div>

                      <div className="items-center gap-2 flex w-full">
                        <div className="flex flex-col items-start gap-1 flex-1">
                          <div className="flex items-center gap-1 px-3 py-2 w-full bg-[#fafbfc] rounded border border-solid border-[#ededf1]">
                            <input
                              defaultValue={task.startDate}
                              className="flex-1 border-0 bg-transparent p-0 font-body font-[number:var(--body-font-weight)] text-[#8b90a5] text-[length:var(--body-font-size)] tracking-[var(--body-letter-spacing)] leading-[var(--body-line-height)] [font-style:var(--body-font-style)]"
                            />
                            <CalendarIcon className="w-4 h-4" />
                          </div>
                        </div>

                        <div className="font-body font-[number:var(--body-font-weight)] text-[#8b90a5] text-[length:var(--body-font-size)] tracking-[var(--body-letter-spacing)] leading-[var(--body-line-height)] [font-style:var(--body-font-style)]">
                          to
                        </div>

                        <div className="flex flex-col items-start gap-1 flex-1">
                          <div className="flex items-center gap-1 px-3 py-2 w-full bg-[#fafbfc] rounded border border-solid border-[#ededf1]">
                            <input
                              defaultValue={task.endDate}
                              className="flex-1 border-0 bg-transparent p-0 font-body font-[number:var(--body-font-weight)] text-[#8b90a5] text-[length:var(--body-font-size)] tracking-[var(--body-letter-spacing)] leading-[var(--body-line-height)] [font-style:var(--body-font-style)]"
                            />
                            <CalendarIcon className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between w-full items-center">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 h-auto p-0 bg-transparent border-none"
                  >
                    <Trash2Icon className="w-4 h-4" />
                    <span className="font-body-strong font-[number:var(--body-strong-font-weight)] text-[#575c72] text-[length:var(--body-strong-font-size)] tracking-[var(--body-strong-letter-spacing)] leading-[var(--body-strong-line-height)] [font-style:var(--body-strong-font-style)]">
                      Delete
                    </span>
                  </button>

                  <button
                    type="button"
                    className="inline-flex items-center gap-1 h-auto p-0 bg-transparent border-none"
                  >
                    <PlusIcon className="w-4 h-4" />
                    <span className="font-body-strong font-[number:var(--body-strong-font-weight)] text-[#0051c3] text-[length:var(--body-strong-font-size)] tracking-[var(--body-strong-letter-spacing)] leading-[var(--body-strong-line-height)] [font-style:var(--body-strong-font-style)]">
                      Task
                    </span>
                  </button>
                </div>

                {laneIndex < laneData.length - 1 && <hr className="w-full h-px border-none bg-[#ededf1]" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
