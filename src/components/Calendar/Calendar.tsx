import { useState } from 'react';
import { CalendarGrid } from './CalendarGrid';
import { ScheduledContent } from '@/types';

interface CalendarProps {
  view: 'week' | 'month';
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  scheduledContent?: ScheduledContent[];
}

export function Calendar({ 
  view,
  selectedDate,
  onDateSelect,
  scheduledContent = [] // provide default empty array
}: CalendarProps) {
  return (
    <div className="w-full h-full">
      <CalendarGrid 
        selectedDate={selectedDate}
        scheduledContent={scheduledContent}
        view={view}
      />
    </div>
  );
} 