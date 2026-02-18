import { FC } from 'react';
import { Badge } from '@/components/badge';

type TypeCellProps = {
  type: string;
};

export const TypeCell: FC<TypeCellProps> = ({ type }) => {
  const label =
    type === 'video' ? 'Video content' : type === 'cover' ? 'Slides' : type;

  return (
    <Badge
      variant="outline"
      className="text-xs px-3 py-1 bg-white text-[var(--arsenic-900)] border-[var(--arsenic-300)] font-semibold"
    >
      {label}
    </Badge>
  );
};
