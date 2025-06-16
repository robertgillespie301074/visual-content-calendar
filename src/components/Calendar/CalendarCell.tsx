import { format } from 'date-fns';
import { PlatformIcon } from '../PlatformIcon';
import { ScheduledContent, ContentVariation } from '@/types';
import { useStore } from '@/store/useStore';

interface CalendarCellProps {
  date: Date;
  isToday?: boolean;
  isSelected?: boolean;
  scheduledContent?: ScheduledContent[];
}

export function CalendarCell({ date, isToday, isSelected, scheduledContent }: CalendarCellProps) {
  const dayNumber = date.getDate();
  const { removeScheduledContent } = useStore();

  return (
    <div
      className={`
        min-h-[100px] p-2 border border-gray-100 relative
        ${isToday ? 'bg-purple-50' : 'bg-white'}
        ${isSelected ? 'border-purple-200' : ''}
      `}
    >
      <div className="flex justify-between items-start">
        <span className={`
          text-sm font-medium
          ${isToday ? 'text-purple-600' : 'text-gray-900'}
        `}>
          {dayNumber}
        </span>
        {isToday && (
          <span className="text-xs text-purple-600 font-medium">Today</span>
        )}
      </div>

      <div className="mt-2 space-y-2">
        {scheduledContent?.map((content, index) => (
          <div 
            key={`${content.content.id}-${index}`}
            className="group bg-white rounded-md shadow-sm border border-gray-100 p-2 hover:border-purple-200 transition-colors relative"
          >
            <button
              onClick={() => removeScheduledContent(content.content.id, content.date)}
              className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs leading-none hover:bg-red-600"
              title="Remove scheduled content"
            >
              ×
            </button>
            <div className="text-xs font-medium text-gray-900 mb-1.5 line-clamp-1">
              {content.content.title}
            </div>
            {content.content.variations.map((variation: ContentVariation) => (
              <div key={variation.platform} className="flex items-start gap-2 mb-1.5 last:mb-0">
                <div className="flex-shrink-0 mt-0.5">
                  <PlatformIcon platform={variation.platform} className="w-3.5 h-3.5 text-gray-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-[11px] text-gray-500 font-medium">
                      {variation.suggestedTime}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-600 mt-0.5 line-clamp-1">
                    {variation.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
} 