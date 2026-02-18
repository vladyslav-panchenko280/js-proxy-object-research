/**
 * TABLE WITH PROXY PATTERN
 *
 * This component demonstrates the Proxy pattern for action wrapping.
 * All the table logic is in the shared TaskTable component.
 * Only the hook implementation differs between study cases.
 */
import { FC } from 'react';
import { TaskItem } from '@/types';
import { TaskTable } from '@/components/task-table';
import { useProxiedActions } from './use-proxied-actions';

type ContentTableProps = {
  tasks: TaskItem[];
  isLoading: boolean;
  onView: (assigneeId: string, taskId: string) => void;
  onStart?: (id: string) => void;
  onComplete?: (id: string) => void;
};

export const ContentTableWithProxy: FC<ContentTableProps> = ({
  tasks,
  isLoading,
  onView,
  onStart,
  onComplete,
}) => {
  const { wrappedActions, activeAction, lastAction } = useProxiedActions({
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
      title="Proxy Pattern Table"
      iconColor="text-green-600"
      badgeColor="bg-green-100 text-green-800"
    />
  );
};
