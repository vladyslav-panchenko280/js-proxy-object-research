# JavaScript Proxy Object - Usability Research

> **Research Goal:** Evaluate practical applicability of `Proxy` object for cross-cutting concerns in real-world React/TypeScript codebases.

## Context

This study started as an exploration of **JavaScript Proxy Object** capabilities but evolved into a broader pattern comparison. The core question: *Is Proxy a good fit for wrapping UI actions with logging, tracking, and error handling?*

**TL;DR:** Proxy is powerful but comes with trade-offs (type erasure, implicit behavior, debugging complexity). This research documents when those trade-offs are acceptable.

---

## Study Case: Action Wrapping Patterns

Comparing two approaches for adding cross-cutting concerns (logging, tracking, error handling) to table actions.

## Patterns Overview

### Explicit Actions (`explicit-wrapper-table/use-wrapped-actions.ts`)

```typescript
const wrappedActions: TableActions = {
  onView: (assigneeId, taskId) => wrapAction('onView', actions.onView, assigneeId, taskId),
  onStart: actions.onStart ? (id) => wrapAction('onStart', actions.onStart, id) : undefined,
  onComplete: actions.onComplete ? (id) => wrapAction('onComplete', actions.onComplete, id) : undefined,
};
```

### Proxy Pattern (`proxy-pattern-table/use-proxied-actions.ts`)

```typescript
const wrappedActions = createActionsProxy(actions, {
  onBeforeAction: (name, args) => { /* ... */ },
  onAfterAction: (name, args) => { /* ... */ },
  onError: (name, error) => { /* ... */ },
});
```

## Proxy Traps - Use Cases

```tsx
const { wrappedActions } = useProxiedActions(actions);

wrappedActions.onView('user-1', 'task-1');   // get - auto-wrapped with hooks
if ('onStart' in wrappedActions) { ... }     // has - check if action exists
Object.keys(wrappedActions).map(...)         // ownKeys - iterate actions
wrappedActions.onView = () => {};            // set - blocked (readonly)
```

| Trap | Use Case |
|------|----------|
| `get` | Call action → auto logging, tracking, error handling |
| `has` | Conditional render button if action exists |
| `ownKeys` | Dynamic menu from available actions |
| `set` | Prevent accidental action override |
| `getOwnPropertyDescriptor` | `Object.entries()` iteration support |

## Comparison

| Aspect | Explicit | Proxy |
|--------|----------|-------|
| New action added | +1 line | Nothing |
| TypeScript args | Fully typed | `unknown[]` |
| External hooks | Yes | No (hardcoded) |
| Stack trace | Clean | Proxy in trace |
| Behavior | Explicit | Implicit |
| Function caching | Manual | Built-in (Map) |
| Readonly protection | No | Yes (set trap) |

## When to Use

### Explicit Actions

- Need typed arguments in hooks
- Need customizable hooks from outside
- Need per-action custom logic
- Team prefers explicit, debuggable code
- Actions change frequently (TypeScript catches missing wrappers)

### Proxy Pattern

- Actions are stable, rarely change
- All actions need identical handling
- Want zero-maintenance when `TableActions` grows
- Need readonly protection
- Need referential stability (cached functions)
- Team comfortable with "magical" behavior

## Architect's Verdict

**Both patterns are valid.** The choice depends on trade-offs:

- **Flexibility vs Automation**: Explicit gives control, Proxy gives convenience
- **Type Safety vs DRY**: Explicit preserves types, Proxy loses them
- **Explicit vs Implicit**: Explicit shows intent, Proxy hides mechanics

For most teams: **start with Explicit**, switch to Proxy only if maintenance becomes a burden.

---

## Research Conclusion: Proxy Usability

| Proxy Strength | Proxy Weakness |
|----------------|----------------|
| Zero-boilerplate for new actions | TypeScript type information lost |
| Built-in immutability (`set` trap) | "Magic" behavior — harder to debug |
| Referential stability out-of-box | Stack traces include Proxy internals |
| Elegant for uniform cross-cutting | Overkill for <5 actions |

**Verdict on Proxy Object:**
Proxy is a **powerful metaprogramming tool**, but in typed React/TS codebases the cost of type erasure often outweighs the DRY benefits. Best reserved for:
- Internal utilities where types aren't exposed
- Scenarios with 10+ uniform actions
- Teams with strong JS fundamentals

---

## Running

```bash
cd table-demo
npm install
npm run dev
```
# js-proxy-object-research
