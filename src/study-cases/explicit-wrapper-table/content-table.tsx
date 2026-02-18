/**
 * TABLE WITH MANUAL WRAPPERS
 *
 * This component demonstrates the manual wrapper pattern for action wrapping.
 * All the table logic is in the shared TaskTable component.
 * Only the hook implementation differs between study cases.
 */
import { FC } from 'react';
import { TaskItem } from '@/types';
import { TaskTable } from '@/components/task-table';
import { useWrappedActions } from './use-wrapped-actions';

type ContentTableProps = {
  tasks: TaskItem[];
  isLoading: boolean;
  onView: (assigneeId: string, taskId: string) => void;
  onStart?: (id: string) => void;
  onComplete?: (id: string) => void;
};

export const ContentTable: FC<ContentTableProps> = ({
  tasks,
  isLoading,
  onView,
  onStart,
  onComplete,
}) => {
  const { wrappedActions, activeAction, lastAction } = useWrappedActions({
    onView,
    onStart,
    onComplete,
  });

  return (
    <TaskTable
      tasks={tasks}
      isLoading={isLoading}
      actions={wrappedActions}
      activeAction={activeAction}
      lastAction={lastAction}
      title="Manual Wrapper Table"
      iconColor="text-blue-600"
      badgeColor="bg-blue-100 text-blue-800"
    />
  );
};
