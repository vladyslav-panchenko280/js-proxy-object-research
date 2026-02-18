import { FC } from 'react';
import { Badge } from '@/components/badge';

type ContentCellProps = {
  title: string;
  isNew?: boolean;
};

export const ContentCell: FC<ContentCellProps> = ({ title, isNew }) => {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-semibold text-[var(--arsenic-900)] truncate max-w-[400px]">
        {title}
      </span>
      {isNew && (
        <Badge
          variant="outline"
          className="text-xs px-2 py-0.5 bg-[var(--ribbon-50)] text-[var(--ribbon-700)] border-[var(--ribbon-200)]"
        >
          New
        </Badge>
      )}
    </div>
  );
};
