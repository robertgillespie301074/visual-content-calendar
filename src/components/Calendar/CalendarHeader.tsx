import { format } from 'date-fns';

interface CalendarHeaderProps {
  currentDate: Date;
  view: 'week' | 'month';
  onViewChange: (view: 'week' | 'month') => void;
  onNavigate: (direction: 'prev' | 'next' | 'today') => void;
}

export function CalendarHeader({ 
  currentDate, 
  view, 
  onViewChange,
  onNavigate 
}: CalendarHeaderProps) {
  const dateFormat = view === 'week' 
    ? "MMM d, yyyy 'Week'"
    : 'MMMM yyyy';

  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-4">
        <h2 className="text-2xl font-semibold text-gray-900">
          {format(currentDate, dateFormat)}
        </h2>
        <div className="flex items-center bg-gray-100 rounded-lg p-1">
          <button
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              view === 'week'
                ? 'bg-white text-purple-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
            onClick={() => onViewChange('week')}
          >
            Week
          </button>
          <button
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              view === 'month'
                ? 'bg-white text-purple-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
            onClick={() => onViewChange('month')}
          >
            Month
          </button>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <button
          onClick={() => onNavigate('prev')}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Previous"
        >
          <svg
            className="w-5 h-5 text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <button
          onClick={() => onNavigate('today')}
          className="px-4 py-2 text-sm font-medium text-purple-600 hover:bg-purple-50 rounded-md transition-colors"
        >
          Today
        </button>
        <button
          onClick={() => onNavigate('next')}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Next"
        >
          <svg
            className="w-5 h-5 text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
} 