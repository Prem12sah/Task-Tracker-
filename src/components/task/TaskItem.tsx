import { useState } from 'react';
import { Check, Calendar, Pencil, Trash2 } from 'lucide-react';
import { Task } from '@/types/task';
import { cn } from '@/lib/utils';
import { format, isToday, isTomorrow, isPast, parseISO } from 'date-fns';

interface TaskItemProps {
  task: Task;
  onToggleStatus: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

function formatDueDate(dateString: string): { text: string; isOverdue: boolean } {
  const date = parseISO(dateString);
  const isOverdue = isPast(date) && !isToday(date);
  
  if (isToday(date)) {
    return { text: 'Today', isOverdue: false };
  }
  if (isTomorrow(date)) {
    return { text: 'Tomorrow', isOverdue: false };
  }
  return { text: format(date, 'MMM d, yyyy'), isOverdue };
}

export function TaskItem({ task, onToggleStatus, onEdit, onDelete }: TaskItemProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const { text: dueDateText, isOverdue } = formatDueDate(task.dueDate);
  const isDone = task.status === 'done';

  const handleDelete = async () => {
    setIsDeleting(true);
    await onDelete(task.id);
  };

  return (
    <div
      className={cn(
        'group flex items-center gap-4 p-4 bg-card rounded-xl shadow-card border border-border/50 transition-all duration-200 hover:shadow-elevated animate-slide-up',
        isDeleting && 'opacity-50 scale-95',
        isDone && 'opacity-75'
      )}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggleStatus(task.id)}
        className={cn(
          'flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200',
          isDone
            ? 'bg-success border-success text-success-foreground'
            : 'border-border hover:border-primary hover:bg-primary/5'
        )}
      >
        {isDone && <Check className="h-3.5 w-3.5" />}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3
          className={cn(
            'font-medium text-card-foreground truncate transition-all',
            isDone && 'line-through text-muted-foreground'
          )}
        >
          {task.title}
        </h3>
        <div className="flex items-center gap-1.5 mt-1">
          <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
          <span
            className={cn(
              'text-sm',
              isOverdue && !isDone ? 'text-destructive font-medium' : 'text-muted-foreground'
            )}
          >
            {dueDateText}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(task)}
          className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          onClick={handleDelete}
          className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
