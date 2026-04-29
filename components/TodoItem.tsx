'use client';

import { useState, useRef, useEffect } from 'react';
import { Todo, Priority } from '@/app/page';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

const priorityConfig: Record<Priority, { dot: string; badge: string; label: string }> = {
  low: { dot: 'bg-emerald-400', badge: 'bg-emerald-50 text-emerald-600', label: 'Low' },
  medium: { dot: 'bg-amber-400', badge: 'bg-amber-50 text-amber-600', label: 'Med' },
  high: { dot: 'bg-red-400', badge: 'bg-red-50 text-red-600', label: 'High' },
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleDoubleClick = () => {
    if (!todo.completed) {
      setIsEditing(true);
      setEditText(todo.text);
    }
  };

  const handleEditSubmit = () => {
    const trimmed = editText.trim();
    if (trimmed && trimmed !== todo.text) {
      onEdit(todo.id, trimmed);
    } else {
      setEditText(todo.text);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleEditSubmit();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const config = priorityConfig[todo.priority];

  return (
    <li className="group py-3 flex items-center gap-3">
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
          todo.completed
            ? 'bg-gradient-to-br from-violet-500 to-indigo-500 border-transparent'
            : 'border-gray-300 hover:border-violet-400'
        }`}
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {todo.completed && (
          <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Priority dot */}
      <span className={`flex-shrink-0 w-2 h-2 rounded-full ${config.dot}`} />

      {/* Text */}
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editText}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
            onBlur={handleEditSubmit}
            onKeyDown={handleKeyDown}
            className="w-full text-sm text-gray-700 bg-transparent border-b-2 border-violet-400 outline-none pb-0.5"
          />
        ) : (
          <span
            onDoubleClick={handleDoubleClick}
            className={`text-sm block truncate cursor-pointer select-none ${
              todo.completed ? 'line-through text-gray-300' : 'text-gray-700'
            }`}
          >
            {todo.text}
          </span>
        )}
      </div>

      {/* Priority badge */}
      <span className={`flex-shrink-0 text-xs px-2 py-0.5 rounded-full font-medium hidden sm:block ${config.badge}`}>
        {config.label}
      </span>

      {/* Delete button */}
      <button
        onClick={() => onDelete(todo.id)}
        className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-gray-300 hover:text-red-400 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100"
        aria-label="Delete todo"
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </li>
  );
}
