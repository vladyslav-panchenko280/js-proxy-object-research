import { FC, HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'react';
import { cn } from './utils';

export const Table: FC<HTMLAttributes<HTMLTableElement>> = ({
  className,
  ...props
}) => (
  <table
    className={cn('w-full caption-bottom text-sm', className)}
    {...props}
  />
);

export const TableHeader: FC<HTMLAttributes<HTMLTableSectionElement>> = ({
  className,
  ...props
}) => <thead className={cn('[&_tr]:border-b', className)} {...props} />;

export const TableBody: FC<HTMLAttributes<HTMLTableSectionElement>> = ({
  className,
  ...props
}) => (
  <tbody className={cn('[&_tr:last-child]:border-0', className)} {...props} />
);

export const TableRow: FC<HTMLAttributes<HTMLTableRowElement>> = ({
  className,
  ...props
}) => (
  <tr
    className={cn(
      'border-b transition-colors hover:bg-gray-50/50 data-[state=selected]:bg-gray-100',
      className
    )}
    {...props}
  />
);

export const TableHead: FC<ThHTMLAttributes<HTMLTableCellElement>> = ({
  className,
  ...props
}) => (
  <th
    className={cn(
      'h-12 px-4 text-left align-middle font-medium text-gray-500 [&:has([role=checkbox])]:pr-0',
      className
    )}
    {...props}
  />
);

export const TableCell: FC<TdHTMLAttributes<HTMLTableCellElement>> = ({
  className,
  ...props
}) => (
  <td
    className={cn('p-4 align-middle [&:has([role=checkbox])]:pr-0', className)}
    {...props}
  />
);
