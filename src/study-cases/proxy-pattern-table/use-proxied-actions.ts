/**
 * Proxy Pattern
 *
 * Auto-wraps all actions via JS Proxy traps.
 *
 * + Automatic - new actions wrapped without code changes
 * + DRY - wrapping logic defined once, applies to all
 * + Cached - wrapped functions memoized per property
 * + Full interception - get, has, ownKeys, set (readonly protection)
 * - Implicit - behavior is "magical"
 * - TypeScript - args become unknown[]
 */
import { useState } from 'react';
import { TableActions, ActionState, UseActionsResult } from '@/components/task-table';

type ProxyHooks = {
  onBeforeAction?: (actionName: string, args: unknown[]) => void;
  onAfterAction?: (actionName: string, args: unknown[], result: unknown) => void;
  onError?: (actionName: string, error: Error) => void;
};

/**
 * Creates a Proxy with multiple traps:
 *
 * - get: wrap functions - `actions.onView()` triggers hooks
 * - has: check existence - `if ('onStart' in actions)`
 * - ownKeys: iterate - `Object.keys(actions).map(...)`
 * - set: block mutations - `actions.onView = fn` throws warning
 * - getOwnPropertyDescriptor: support-→ `Object.entries(actions)`
 */
function createActionsProxy<T extends Record<string, unknown>>(actions: T, hooks: ProxyHooks): T {
  const cache = new Map<string, Function>();

  return new Proxy(actions, {
    // Intercept property access - wrap functions with hooks
    get(target, prop: string) {
      const original = target[prop];
      if (typeof original !== 'function') return original;

      // Cache wrapped functions for referential stability
      if (!cache.has(prop)) {
        cache.set(prop, (...args: unknown[]) => {
          try {
            hooks.onBeforeAction?.(prop, args);
            const result = (original as Function)(...args);
            hooks.onAfterAction?.(prop, args, result);
            return result;
          } catch (error) {
            hooks.onError?.(prop, error as Error);
            throw error;
          }
        });
      }
      return cache.get(prop);
    },

    // Intercept `in` operator: 'onStart' in actions
    has(target, prop: string) {
      return prop in target;
    },

    // Intercept Object.keys(), for...in, Object.entries()
    ownKeys(target) {
      return Reflect.ownKeys(target);
    },

    // Prevent mutations - actions are readonly
    set() {
      console.warn('[Proxy] Actions are readonly');
      return false;
    },

    // Support Object.getOwnPropertyDescriptor()
    getOwnPropertyDescriptor(target, prop) {
      return Object.getOwnPropertyDescriptor(target, prop);
    },
  });
}

/**
 * Usage:
 * ```tsx
 * const { wrappedActions } = useProxiedActions(actions);
 *
 * wrappedActions.onView('user-1', 'task-1');     // get - auto-wrapped
 * if ('onStart' in wrappedActions) { ... }       // has - check exists
 * Object.keys(wrappedActions).map(...)           // ownKeys - iterate
 * wrappedActions.onView = () => {};              // set - blocked
 * ```
 */
export function useProxiedActions(actions: TableActions): UseActionsResult {
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [lastAction, setLastAction] = useState<ActionState | null>(null);

  const wrappedActions = createActionsProxy(actions, {
    onBeforeAction: (actionName, args) => {
      setActiveAction(actionName);
      console.log(`[Proxy] Action Start: ${actionName}`, { args, time: new Date() });
    },
    onAfterAction: (actionName, args) => {
      setActiveAction(null);
      setLastAction({ name: actionName, args, timestamp: new Date() });
      console.log(`[Proxy] Action Complete: ${actionName}`, { args, time: new Date() });
    },
    onError: (actionName, error) => {
      setActiveAction(null);
      console.error(`[Proxy] Action Error: ${actionName}`, { error, time: new Date() });
    },
  });

  return { wrappedActions, activeAction, lastAction };
}
