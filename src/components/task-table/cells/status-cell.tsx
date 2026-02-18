import { FC, CSSProperties, ReactNode } from 'react';
import {
  CircleCheckBig,
  Clock,
  Play,
  Code2,
  TestTube2,
  ExternalLink,
  GitMerge,
  Rocket,
} from 'lucide-react';
import { TaskStatusType } from '@/types';

type StatusCellProps = {
  status: TaskStatusType;
  isOverdue: boolean;
};

type StatusConfig = {
  label: string;
  icon: ReactNode;
  style: CSSProperties;
};

const getStatusConfig = (
  status: TaskStatusType,
  isOverdue: boolean
): StatusConfig => {
  if (isOverdue) {
    return {
      label: 'Overdue',
      icon: <Clock className="h-[12px] w-[12px]" />,
      style: {
        backgroundColor: '#fef2f2',
        color: '#b91c1c',
        borderColor: '#fecaca',
      },
    };
  }

  switch (status) {
    case 'todo':
      return {
        label: 'To Do',
        icon: <CircleCheckBig className="h-[12px] w-[12px]" />,
        style: {
          backgroundColor: '#f9fafb',
          color: '#6b7280',
          borderColor: '#e5e7eb',
        },
      };
    case 'in_progress':
      return {
        label: 'In Progress',
        icon: <Play className="h-[12px] w-[12px]" />,
        style: {
          backgroundColor: '#eff6ff',
          color: '#2563eb',
          borderColor: '#bfdbfe',
        },
      };
    case 'code_review':
      return {
        label: 'Code Review',
        icon: <Code2 className="h-[12px] w-[12px]" />,
        style: {
          backgroundColor: '#faf5ff',
          color: '#7c3aed',
          borderColor: '#e9d5ff',
        },
      };
    case 'qa_testing':
      return {
        label: 'QA Testing',
        icon: <TestTube2 className="h-[12px] w-[12px]" />,
        style: {
          backgroundColor: '#fdf4ff',
          color: '#a855f7',
          borderColor: '#f5d0fe',
        },
      };
    case 'blocked_external':
      return {
        label: 'Blocked',
        icon: <ExternalLink className="h-[12px] w-[12px] truncate" />,
        style: {
          backgroundColor: '#fef3c7',
          color: '#d97706',
          borderColor: '#fde68a',
        },
      };
    case 'merged':
      return {
        label: 'Merged',
        icon: <GitMerge className="h-[12px] w-[12px]" />,
        style: {
          backgroundColor: '#ecfdf5',
          color: '#059669',
          borderColor: '#a7f3d0',
        },
      };
    case 'deployed':
      return {
        label: 'Deployed',
        icon: <Rocket className="h-[12px] w-[12px]" />,
        style: {
          backgroundColor: '#f0fdf4',
          color: '#15803d',
          borderColor: '#bbf7d0',
        },
      };
    default:
      return {
        label: status,
        icon: null,
        style: {
          backgroundColor: '#f9fafb',
          color: '#374151',
          borderColor: '#e5e7eb',
        },
      };
  }
};

export const StatusCell: FC<StatusCellProps> = ({ status, isOverdue }) => {
  const config = getStatusConfig(status, isOverdue);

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
