import { FC } from 'react';

type DatetimeCellProps = {
  dateString: string;
};

export const DatetimeCell: FC<DatetimeCellProps> = ({ dateString }) => {
  const date = new Date(dateString);

  const formattedDate = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const formattedTime = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  return (
    <div className="flex flex-col">
      <span className="text-sm font-medium text-[var(--arsenic-900)]">
        {formattedDate}
      </span>
      <span className="text-xs font-bold text-[var(--arsenic-500)]">
        {formattedTime}
      </span>
    </div>
  );
};
