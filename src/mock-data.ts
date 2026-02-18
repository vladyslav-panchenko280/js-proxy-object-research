import { TaskItem, TaskStatusType, TaskPriority } from './types';

const TASK_TITLES = [
  'Implement user authentication flow',
  'Fix pagination bug on dashboard',
  'Add dark mode support',
  'Optimize database queries',
  'Refactor payment module',
  'Write unit tests for API',
  'Update dependencies to latest',
  'Implement search functionality',
  'Add export to CSV feature',
  'Fix memory leak in websocket',
  'Create onboarding tutorial',
  'Migrate to TypeScript strict mode',
  'Add rate limiting to API',
  'Implement file upload feature',
  'Fix responsive layout issues',
  'Add two-factor authentication',
  'Create admin dashboard',
  'Implement notification system',
  'Add analytics tracking',
  'Fix cross-browser compatibility',
  'Implement caching layer',
  'Add localization support',
  'Create API documentation',
  'Implement webhook system',
  'Add audit logging',
  'Fix timezone handling',
  'Implement batch processing',
  'Add GraphQL support',
  'Create mobile app API',
  'Implement SSO integration',
];

const ASSIGNEE_NAMES = [
  'Alex Turner',
  'Maria Rodriguez',
  'James Kim',
  'Olivia Johnson',
  'Ethan Williams',
  'Sophie Chen',
  'Liam O\'Brien',
  'Emma Watson',
  'Noah Garcia',
  'Isabella Martinez',
  'Lucas Brown',
  'Mia Thompson',
  'Benjamin Lee',
  'Charlotte Wilson',
  'William Davis',
];

const STATUSES: TaskStatusType[] = [
  'todo',
  'in_progress',
  'code_review',
  'qa_testing',
  'blocked_external',
  'merged',
  'deployed',
];

const PRIORITIES: TaskPriority[] = ['critical', 'high', 'medium', 'low'];

function randomDate(start: Date, end: Date): Date {
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  );
}

function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

export function generateMockData(count: number): TaskItem[] {
  const now = new Date();
  const threeMonthsAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);

  return Array.from({ length: count }, (_, index) => {
    const status = randomElement(STATUSES);
    const isOverdue = Math.random() < 0.15;

    return {
      id: generateId(),
      title: `${randomElement(TASK_TITLES)} #${index + 1}`,
      priority: randomElement(PRIORITIES),
      assigneeId: generateId(),
      assigneeName: randomElement(ASSIGNEE_NAMES),
      status,
      updatedAt: randomDate(threeMonthsAgo, now).toISOString(),
      isOverdue,
    };
  });
}
