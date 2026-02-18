/**
 * Shared Task Table Component
 *
 * Accepts pre-wrapped actions - doesn't care HOW they were wrapped.
 * This allows study cases to focus only on the wrapping strategy.
 */
import { FC, useRef, useCallback, useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  ColumnDef,
  flexRender,
} from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/table';
import { ListTodo, ArrowUp, ArrowDown } from 'lucide-react';
import { TaskItem } from '@/types';
import {
  ContentCell,
  DatetimeCell,
  ActionsCell,
  StatusCell,
} from '@/components/task-table/cells';
import { cn } from '@/components/utils';
import { Button } from '@/components/button';
import { TableActions, ActionState } from './types';

const COLUMN_WIDTHS = {
  task: 'w-[30%]',
  assignee: 'w-[20%]',
  status: 'w-[20%]',
  updated: 'w-[18%]',
  actions: 'w-[15%]',
};

type SortDirection = 'asc' | 'desc';

export type TaskTableProps = {
  // Data
  tasks: TaskItem[];
  isLoading: boolean;
  // Pre-wrapped actions (wrapped by hook in study case)
  actions: TableActions;
  // State from the wrapping hook
  activeAction: string | null;
  lastAction: ActionState | null;
  // Customization
  title: string;
  iconColor?: string;
  badgeColor?: string;
};

export const TaskTable: FC<TaskTableProps> = ({
  tasks,
  isLoading,
  actions,
  activeAction,
  lastAction,
  title,
  iconColor = 'text-blue-600',
  badgeColor = 'bg-blue-100 text-blue-800',
}) => {
  const parentRef = useRef<HTMLDivElement>(null);
  const [updatedSort, setUpdatedSort] = useState<SortDirection>('desc');

  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => {
      const dateA = new Date(a.updatedAt).getTime();
      const dateB = new Date(b.updatedAt).getTime();
      return updatedSort === 'asc' ? dateA - dateB : dateB - dateA;
    });
  }, [tasks, updatedSort]);

  const toggleUpdatedSort = () => {
    setUpdatedSort((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  };

  const columns: ColumnDef<TaskItem>[] = [
    {
      id: 'task',
      header: 'Task',
      cell: ({ row }) => (
        <ContentCell title={row.original.title || 'Untitled Task'} />
      ),
    },
    {
      id: 'assignee',
      header: 'Assignee',
      cell: ({ row }) => (
        <span className="text-sm font-medium text-[var(--arsenic-900)]">
          {row.original.assigneeName || 'Unassigned'}
        </span>
      ),
    },
    {
      id: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <StatusCell
          status={row.original.status}
          isOverdue={row.original.isOverdue}
        />
      ),
    },
    {
      id: 'updated',
      header: () => (
        <Button
          onClick={toggleUpdatedSort}
          variant="ghost"
          className="flex items-center gap-1 p-0 px-0 h-auto cursor-pointer"
        >
          <span>Updated</span>
          {updatedSort === 'asc' ? (
            <ArrowUp className="h-4 w-4 text-blue-600" />
          ) : (
            <ArrowDown className="h-4 w-4 text-blue-600" />
          )}
        </Button>
      ),
      cell: ({ row }) => <DatetimeCell dateString={row.original.updatedAt} />,
    },
    {
      id: 'actions',
      header: '',
      cell: ({ row }) => (
        <ActionsCell
          item={row.original}
          onView={actions.onView}
          onStart={actions.onStart}
          onComplete={actions.onComplete}
        />
      ),
    },
  ];

  const table = useReactTable({
    data: sortedTasks,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const { rows } = table.getRowModel();

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: useCallback(() => 72, []),
    overscan: 5,
  });

  const virtualItems = virtualizer.getVirtualItems();
  const totalSize = virtualizer.getTotalSize();

  const getColumnWidth = (columnId: string) => {
    return COLUMN_WIDTHS[columnId as keyof typeof COLUMN_WIDTHS] || '';
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg border border-gray-200">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center gap-2">
          <ListTodo className={cn('h-5 w-5', iconColor)} />
          <span className="text-lg font-semibold text-[var(--arsenic-900)]">
            {title}
          </span>
        </div>
        {activeAction && (
          <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
            Running: {activeAction}
          </span>
        )}
        {lastAction && !activeAction && (
          <span className={cn('text-xs px-2 py-1 rounded', badgeColor)}>
            Last: {lastAction.name}
          </span>
        )}
      </div>

      <div ref={parentRef} className="flex-1 min-h-0 overflow-auto">
        {sortedTasks.length === 0 && !isLoading ? (
          <div className="flex items-center justify-center h-full p-12 text-[var(--arsenic-500)]">
            No tasks found
          </div>
        ) : (
          <Table className="min-w-[800px] table-fixed">
            <TableHeader className="sticky top-0 bg-white z-10">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className="hover:bg-transparent">
                  {headerGroup.headers.map((header, index) => (
                    <TableHead
                      key={header.id}
                      className={cn(
                        'px-6 py-3 text-xs font-medium text-[var(--arsenic-500)] uppercase tracking-wider',
                        getColumnWidth(header.id),
                        index === headerGroup.headers.length - 1 && 'text-right',
                        header.id === 'updated' && 'bg-[#F2F2FF] cursor-pointer'
                      )}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {virtualItems.length > 0 && (
                <tr style={{ height: `${virtualItems[0].start}px` }} />
              )}
              {virtualItems.map((virtualRow) => {
                const row = rows[virtualRow.index];
                return (
                  <TableRow
                    key={row.id}
                    data-index={virtualRow.index}
                    className="border-b border-[var(--arsenic-100)] hover:bg-gray-50"
                    style={{ height: `${virtualRow.size}px` }}
                  >
                    {row.getVisibleCells().map((cell, index, cells) => (
                      <TableCell
                        key={cell.id}
                        className={cn(
                          'px-6 py-4',
                          getColumnWidth(cell.column.id),
                          index === cells.length - 1 && 'text-right'
                        )}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })}
              {virtualItems.length > 0 && (
                <tr
                  style={{
                    height: `${totalSize - virtualItems[virtualItems.length - 1].end}px`,
                  }}
                />
              )}
            </TableBody>
          </Table>
        )}
        {isLoading && (
          <div className="p-6 text-center text-[var(--arsenic-500)]">
            Loading...
          </div>
        )}
      </div>
    </div>
  );
};
