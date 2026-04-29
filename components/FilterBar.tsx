'use client';

import { Filter } from '@/app/page';

interface FilterBarProps {
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  activeCount: number;
  completedCount: number;
}

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function FilterBar({ filter, onFilterChange, activeCount, completedCount }: FilterBarProps) {
  const counts: Record<Filter, number> = {
    all: activeCount + completedCount,
    active: activeCount,
    completed: completedCount,
  };

  return (
    <div className="flex gap-1 mb-2">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={`flex-1 py-2 px-3 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 ${
            filter === f.value
              ? 'bg-violet-50 text-violet-600'
              : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
          }`}
        >
          {f.label}
          <span
            className={`text-xs px-1.5 py-0.5 rounded-full ${
              filter === f.value ? 'bg-violet-100 text-violet-600' : 'bg-gray-100 text-gray-400'
            }`}
          >
            {counts[f.value]}
          </span>
        </button>
      ))}
    </div>
  );
}
