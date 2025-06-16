import { useState } from 'react';
import { format, startOfWeek, startOfMonth, addDays, addWeeks, addMonths, subWeeks, subMonths, isSameDay, isSameMonth, endOfWeek, endOfMonth } from 'date-fns';
import { ContentIdea } from '@/types';
import { CalendarSlot } from './CalendarSlot';
import { CalendarHeader } from './CalendarHeader';

interface CalendarGridProps {
  selectedDate: Date;
  scheduledContent: {
    date: string;
    content: ContentIdea;
  }[];
  view?: 'week' | 'month';
}

export function CalendarGrid({ selectedDate, scheduledContent, view: initialView = 'week' }: CalendarGridProps) {
  const [view, setView] = useState<'week' | 'month'>(initialView);
  const [currentDate, setCurrentDate] = useState(selectedDate);
  
  const handleNavigate = (direction: 'prev' | 'next' | 'today') => {
    if (direction === 'today') {
      setCurrentDate(new Date());
      return;
    }

    if (view === 'week') {
      setCurrentDate(direction === 'next' 
        ? addWeeks(currentDate, 1)
        : subWeeks(currentDate, 1)
      );
    } else {
      setCurrentDate(direction === 'next'
        ? addMonths(currentDate, 1)
        : subMonths(currentDate, 1)
      );
    }
  };

  const getDates = () => {
    if (view === 'week') {
      const start = startOfWeek(currentDate);
      return Array.from({ length: 7 }, (_, i) => addDays(start, i));
    } else {
      const start = startOfMonth(currentDate);
      const end = endOfMonth(currentDate);
      const firstWeekStart = startOfWeek(start);
      const lastWeekEnd = endOfWeek(end);
      
      const days: Date[] = [];
      let current = firstWeekStart;
      
      while (current <= lastWeekEnd) {
        days.push(current);
        current = addDays(current, 1);
      }
      
      return days;
    }
  };

  const dates = getDates();
  const today = new Date();

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <CalendarHeader 
        currentDate={currentDate}
        view={view}
        onViewChange={setView}
        onNavigate={handleNavigate}
      />
      
      <div className={`grid gap-4 mt-4 ${view === 'week' ? 'grid-cols-1' : ''}`}>
        {/* Day headers */}
        <div className={`grid grid-cols-7 ${view === 'month' ? 'mb-2' : ''}`}>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div 
              key={day}
              className="text-center text-sm font-medium text-gray-500"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div 
          className={`grid grid-cols-7 gap-2 ${
            view === 'week' 
              ? 'h-[600px] grid-rows-1' 
              : 'auto-rows-fr'
          }`}
        >
          {dates.map((date) => {
            const dateStr = date.toISOString().split('T')[0];
            const dayContent = scheduledContent.filter(
              (item) => item.date.startsWith(dateStr)
            );

            return (
              <CalendarSlot
                key={dateStr}
                date={date}
                isToday={isSameDay(date, today)}
                isCurrentMonth={view === 'week' || isSameMonth(date, currentDate)}
                content={dayContent}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
} 