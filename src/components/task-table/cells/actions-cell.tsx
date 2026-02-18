import { FC, ReactNode } from 'react';
import {
  MoreHorizontal,
  Eye,
  Play,
  CheckCircle2,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/dropdown-menu';
import { Button } from '@/components/button';
import { TaskItem } from '@/types';

type ActionsCellProps = {
  item: TaskItem;
  onView: (assigneeId: string, taskId: string) => void;
  onStart?: (id: string) => void;
  onComplete?: (id: string) => void;
};

export const ActionsCell: FC<ActionsCellProps> = ({
  item,
  onView,
  onStart,
  onComplete,
}) => {
  const actions: {
    label: string;
    icon: ReactNode;
    onClick: () => void;
  }[] = [
    {
      label: 'View',
      icon: <Eye className="h-4 w-4 text-gray-600" />,
      onClick: () => onView(item.assigneeId, item.id),
    },
  ];

  if (onStart) {
    actions.push({
      label: 'Start',
      icon: <Play className="h-4 w-4 text-blue-600" />,
      onClick: () => onStart(item.id),
    });
  }

  if (onComplete) {
    actions.push({
      label: 'Complete',
      icon: <CheckCircle2 className="h-4 w-4 text-green-600" />,
      onClick: () => onComplete(item.id),
    });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="w-12 h-8 p-0 hover:bg-gray-100 cursor-pointer"
        >
          <MoreHorizontal className="h-4 w-4 text-gray-600" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-50">
        {actions.map((action, index) => (
          <DropdownMenuItem
            key={index}
            onClick={action.onClick}
            className="cursor-pointer"
          >
            <span className="mr-2">{action.icon}</span>
            {action.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
