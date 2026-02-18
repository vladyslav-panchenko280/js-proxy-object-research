/**
 * Explicit Actions Pattern
 *
 * Explicit wrappers for each action with customizable intercept hooks.
 *
 * + TypeScript - typed args per action
 * + Customizable - external hooks from outside
 * + Explicit - visible what's wrapped
 * + Debuggable - clean stack traces
 * - Maintenance - must update when TableActions changes
 */
import { useState } from 'react';
import { TableActions, ActionState, UseActionsResult } from '@/components/task-table';

/** Intercept hooks for custom behavior (analytics, logging, etc.) */
export type InterceptHooks = {
  onBeforeAction?: (actionName: string, args: unknown[]) => void;
  onAfterAction?: (actionName: string, args: unknown[]) => void;
  onError?: (actionName: string, error: Error) => void;
};

export function useWrappedActions(
  actions: TableActions,
  hooks?: InterceptHooks
): UseActionsResult {
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [lastAction, setLastAction] = useState<ActionState | null>(null);

  const wrapAction = <T extends unknown[]>(
    actionName: string,
    action: ((...args: T) => void) | undefined,
    ...args: T
  ) => {
    if (!action) return;

    setActiveAction(actionName);
    console.log(`[Explicit] Action Start: ${actionName}`, { args, time: new Date() });
    hooks?.onBeforeAction?.(actionName, args);

    try {
      action(...args);
      hooks?.onAfterAction?.(actionName, args);
    } catch (error) {
      hooks?.onError?.(actionName, error as Error);
      throw error;
    } finally {
      setActiveAction(null);
    }

    setLastAction({ name: actionName, args, timestamp: new Date() });
    console.log(`[Explicit] Action Complete: ${actionName}`, { args, time: new Date() });
  };

  const wrappedActions: TableActions = {
    onView: (assigneeId, taskId) => wrapAction('onView', actions.onView, assigneeId, taskId),
    onStart: actions.onStart ? (id) => wrapAction('onStart', actions.onStart, id) : undefined,
    onComplete: actions.onComplete
      ? (id) => wrapAction('onComplete', actions.onComplete, id)
      : undefined,
  };

  return { wrappedActions, activeAction, lastAction };
}
