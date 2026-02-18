export type TaskStatusType =
  | 'todo'
  | 'in_progress'
  | 'code_review'
  | 'qa_testing'
  | 'blocked_external'
  | 'merged'
  | 'deployed';

export type TaskPriority = 'critical' | 'high' | 'medium' | 'low';

export type TaskItem = {
  id: string;
  title: string;
  priority: TaskPriority;
  assigneeId: string;
  assigneeName: string;
  status: TaskStatusType;
  updatedAt: string;
  isOverdue: boolean;
};
