import { useState } from 'react';
import { ContentIdea, Platform } from '@/types';
import { PlatformIcon } from '@/components/PlatformIcon';
import { useStore } from '@/store/useStore';
import { format, parseISO, startOfDay } from 'date-fns';

interface ContentCardProps {
  idea: ContentIdea;
}

interface ScheduleState {
  [platform: string]: {
    date: string;
    time: string;
  } | null;
}

interface ScheduleFormState {
  date: string;
  time: string;
  content: string;
}

function formatScheduledDateTime(date: string, time: string) {
  try {
    const [hours, minutes] = time.split(':');
    const paddedHours = hours.padStart(2, '0');
    const paddedMinutes = (minutes || '00').padStart(2, '0');
    
    // Create date string in local timezone
    const localDate = startOfDay(new Date(date));
    localDate.setHours(parseInt(paddedHours, 10));
    localDate.setMinutes(parseInt(paddedMinutes, 10));
    
    return format(localDate, 'MMM d, h:mm a');
  } catch (error) {
    return `${date} ${time}`;
  }
}

function PlatformScheduleButton({ 
  platform, 
  isScheduled,
  onSchedule,
  onUnschedule,
  scheduledDateTime,
  content
}: { 
  platform: Platform;
  isScheduled: boolean;
  scheduledDateTime?: { date: string; time: string };
  onSchedule: (platform: Platform) => void;
  onUnschedule: (platform: Platform) => void;
  content: string;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <PlatformIcon platform={platform} className="w-5 h-5" />
          <span className="font-medium">{platform}</span>
        </div>
        
        <button
          onClick={() => onSchedule(platform)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 text-purple-600 hover:bg-purple-100 rounded-full text-sm font-medium transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Schedule
        </button>
      </div>

      <div className={`text-gray-600 ${!isExpanded ? 'line-clamp-4' : ''}`}>
        {content}
      </div>
      
      {content.length > 150 && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-purple-600 text-sm mt-2 hover:text-purple-700 transition-colors"
        >
          {isExpanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  );
}

export function ContentCard({ idea }: ContentCardProps) {
  const [scheduleState, setScheduleState] = useState<ScheduleState>({});
  const [showScheduler, setShowScheduler] = useState<Platform | null>(null);
  const [scheduleForm, setScheduleForm] = useState<ScheduleFormState>({
    date: new Date().toISOString().split('T')[0],
    time: '09:00',
    content: ''
  });

  const handleSchedule = (platform: Platform) => {
    const variation = idea.variations.find(v => v.platform === platform);
    if (!variation) return;
    setShowScheduler(platform);
    setScheduleForm(prev => ({
      ...prev,
      content: variation.content
    }));
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-200">
        <h3 className="font-medium text-gray-900">{idea.title}</h3>
      </div>
      
      <div className="p-4 space-y-4">
        {idea.variations.map((variation) => (
          <PlatformScheduleButton
            key={variation.platform}
            platform={variation.platform}
            content={variation.content}
            isScheduled={false}
            onSchedule={handleSchedule}
            onUnschedule={() => {}}
          />
        ))}
      </div>

      {showScheduler && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4 p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-medium text-gray-900">
                Schedule for {showScheduler}
              </h4>
              <button 
                onClick={() => setShowScheduler(null)}
                className="text-gray-400 hover:text-gray-500"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Content</label>
                <textarea
                  value={scheduleForm.content}
                  onChange={(e) => setScheduleForm(prev => ({ ...prev, content: e.target.value }))}
                  className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[100px]"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Date</label>
                  <input
                    type="date"
                    value={scheduleForm.date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setScheduleForm(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Time</label>
                  <input
                    type="time"
                    value={scheduleForm.time}
                    onChange={(e) => setScheduleForm(prev => ({ ...prev, time: e.target.value }))}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowScheduler(null)}
                className="px-4 py-2 text-sm text-gray-700 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Handle schedule submission
                  setShowScheduler(null);
                }}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
              >
                Schedule Post
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 