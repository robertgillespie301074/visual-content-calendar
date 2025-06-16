import { format, parseISO } from 'date-fns';
import { ContentIdea } from '@/types';
import { PlatformIcon } from '@/components/PlatformIcon';
import { useStore } from '@/store/useStore';

interface CalendarSlotProps {
  date: Date;
  isToday: boolean;
  isCurrentMonth: boolean;
  content: {
    date: string;
    content: ContentIdea;
  }[];
}

export function CalendarSlot({ date, isToday, isCurrentMonth, content }: CalendarSlotProps) {
  const dateStr = date.toISOString().split('T')[0];
  const { removeScheduledContent } = useStore();

  const formatScheduledTime = (dateStr: string, timeStr: string) => {
    try {
      // Ensure we have a valid time string
      const [hours, minutes] = timeStr.split(':');
      const paddedHours = hours.padStart(2, '0');
      const paddedMinutes = (minutes || '00').padStart(2, '0');
      
      // Create an ISO date string
      const isoString = `${dateStr}T${paddedHours}:${paddedMinutes}:00`;
      return format(parseISO(isoString), 'h:mm a');
    } catch (error) {
      return timeStr; // Fallback to original time string if parsing fails
    }
  };

  return (
    <div
      className={`
        min-h-[120px] p-2 border rounded-lg transition-all relative
        ${isToday ? 'border-purple-400 bg-purple-50' : 'border-gray-200'}
        ${!isCurrentMonth ? 'bg-gray-50' : 'bg-white'}
      `}
      data-date={dateStr}
    >
      <div className="text-right mb-2">
        <span
          className={`
            inline-flex items-center justify-center w-6 h-6 rounded-full text-sm
            ${isToday ? 'bg-purple-600 text-white' : ''}
            ${!isCurrentMonth ? 'text-gray-400' : 'text-gray-700'}
          `}
        >
          {format(date, 'd')}
        </span>
      </div>

      <div className="space-y-2">
        {content.map(({ content: item, date: itemDate }) => (
          <div
            key={item.id}
            className="group p-2 bg-white rounded border border-gray-200 shadow-sm text-sm relative"
          >
            <button
              onClick={() => removeScheduledContent(item.id, item.variations[0].platform, itemDate)}
              className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow-sm hover:bg-red-600"
              aria-label="Remove content"
            >
              ×
            </button>
            
            <div className="absolute bottom-full left-0 mb-2 w-80 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
              <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <PlatformIcon platform={item.variations[0].platform} className="w-4 h-4" />
                    <span className="font-medium text-sm">{item.variations[0].platform}</span>
                  </div>
                  <span className="text-xs text-gray-500">
                    {formatScheduledTime(itemDate, item.variations[0].suggestedTime || '09:00')}
                  </span>
                </div>
                <h4 className="font-medium text-gray-900 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600 whitespace-pre-wrap">
                  {item.variations[0].content}
                </p>
              </div>
            </div>
            
            <div className="font-medium text-gray-900 truncate pr-4">
              {item.title}
            </div>
            
            <div className="flex flex-wrap items-center gap-1 mt-2">
              {item.variations.map((variation) => (
                <div
                  key={variation.platform}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600"
                >
                  <PlatformIcon platform={variation.platform} className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{variation.platform}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-2 text-xs text-gray-500">
              {formatScheduledTime(itemDate, item.variations[0].suggestedTime || '09:00')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 