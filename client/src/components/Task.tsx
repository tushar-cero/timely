import React, { memo } from 'react';

type TaskProps = {
  index: any;
  color: string;
  text: string;
  percentage: number;
  style: React.CSSProperties;
};

export const Task = memo((props: TaskProps) => {
  const { index, color, text, percentage, style } = props;

  return (
    <div
      style={style}
      key={index}
      className={`inline-flex items-center gap-2 pl-0 pr-2 py-0 rounded-sm absolute overflow-hidden shadow-shadow-m top-[${
        40 + index * 36
      }px] left-[162px] bg-[${color}33]`}
    >
      <div className="relative w-1 h-7" style={{ background: color }} />
      <span className="relative w-fit font-body text-[#24252d] whitespace-nowrap">{text}</span>
      <span className={`relative w-fit font-body text-[${color}] whitespace-nowrap`}>•</span>
      <span className="relative w-fit font-body text-[#24252d] whitespace-nowrap">{percentage}</span>
    </div>
  );
});
