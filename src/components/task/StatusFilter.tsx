import { FilterStatus } from '@/types/task';
import { cn } from '@/lib/utils';

interface StatusFilterProps {
  value: FilterStatus;
  onChange: (value: FilterStatus) => void;
  counts: { all: number; pending: number; done: number };
}

const filters: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'done', label: 'Done' },
];

export function StatusFilter({ value, onChange, counts }: StatusFilterProps) {
  return (
    <div className="flex items-center gap-1 p-1 bg-secondary rounded-lg">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onChange(filter.value)}
          className={cn(
            'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200',
            value === filter.value
              ? 'bg-card text-foreground shadow-subtle'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {filter.label}
          <span
            className={cn(
              'min-w-[20px] h-5 flex items-center justify-center rounded-full text-xs',
              value === filter.value
                ? 'bg-primary/10 text-primary'
                : 'bg-muted text-muted-foreground'
            )}
          >
            {counts[filter.value]}
          </span>
        </button>
      ))}
    </div>
  );
}
