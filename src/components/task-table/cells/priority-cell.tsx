import { FC, CSSProperties, ReactNode } from 'react';
import {
  AlertCircle,
  ArrowUp,
  Minus,
  ArrowDown,
} from 'lucide-react';
import { TaskPriority } from '@/types';

type PriorityCellProps = {
  priority: TaskPriority;
};

type PriorityConfig = {
  label: string;
  icon: ReactNode;
  style: CSSProperties;
};

const getPriorityConfig = (priority: TaskPriority): PriorityConfig => {
  switch (priority) {
    case 'critical':
      return {
        label: 'Critical',
        icon: <AlertCircle className="h-[12px] w-[12px]" />,
        style: {
          backgroundColor: '#fef2f2',
          color: '#dc2626',
          borderColor: '#fecaca',
        },
      };
    case 'high':
      return {
        label: 'High',
        icon: <ArrowUp className="h-[12px] w-[12px]" />,
        style: {
          backgroundColor: '#fff7ed',
          color: '#ea580c',
          borderColor: '#fed7aa',
        },
      };
    case 'medium':
      return {
        label: 'Medium',
        icon: <Minus className="h-[12px] w-[12px]" />,
        style: {
          backgroundColor: '#eff6ff',
          color: '#2563eb',
          borderColor: '#bfdbfe',
        },
      };
    case 'low':
      return {
        label: 'Low',
        icon: <ArrowDown className="h-[12px] w-[12px]" />,
        style: {
          backgroundColor: '#f9fafb',
          color: '#6b7280',
          borderColor: '#e5e7eb',
        },
      };
    default:
      return {
        label: priority,
        icon: null,
        style: {
          backgroundColor: '#f9fafb',
          color: '#374151',
          borderColor: '#e5e7eb',
        },
      };
  }
};

export const PriorityCell: FC<PriorityCellProps> = ({ priority }) => {
  const config = getPriorityConfig(priority);

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full border"
      style={config.style}
    >
      {config.icon}
      {config.label}
    </span>
  );
};
