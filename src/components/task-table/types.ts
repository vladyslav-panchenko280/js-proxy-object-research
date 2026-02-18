export type TableActions = {
  onView: (assigneeId: string, taskId: string) => void;
  onStart?: (id: string) => void;
  onComplete?: (id: string) => void;
};

export type ActionState = {
  name: string;
  args: unknown[];
  timestamp: Date;
};

export type UseActionsResult = {
  wrappedActions: TableActions;
  activeAction: string | null;
  lastAction: ActionState | null;
};
