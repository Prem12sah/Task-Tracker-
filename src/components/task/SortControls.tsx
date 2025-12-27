import { ArrowUpDown, Calendar, Type } from 'lucide-react';
import { SortBy, SortOrder } from '@/types/task';
import { cn } from '@/lib/utils';

interface SortControlsProps {
  sortBy: SortBy;
  sortOrder: SortOrder;
  onSortByChange: (value: SortBy) => void;
  onToggleOrder: () => void;
}

export function SortControls({ sortBy, sortOrder, onSortByChange, onToggleOrder }: SortControlsProps) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1 p-1 bg-secondary rounded-lg">
        <button
          onClick={() => onSortByChange('date')}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200',
            sortBy === 'date'
              ? 'bg-card text-foreground shadow-subtle'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Calendar className="h-3.5 w-3.5" />
          Date
        </button>
        <button
          onClick={() => onSortByChange('name')}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200',
            sortBy === 'name'
              ? 'bg-card text-foreground shadow-subtle'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Type className="h-3.5 w-3.5" />
          Name
        </button>
      </div>
      <button
        onClick={onToggleOrder}
        className="flex items-center justify-center h-9 w-9 rounded-lg bg-secondary text-muted-foreground hover:text-foreground transition-colors"
        title={sortOrder === 'asc' ? 'Ascending' : 'Descending'}
      >
        <ArrowUpDown className={cn('h-4 w-4 transition-transform', sortOrder === 'desc' && 'rotate-180')} />
      </button>
    </div>
  );
}
