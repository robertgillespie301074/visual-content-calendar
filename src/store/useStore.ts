import { create } from 'zustand';
import { ContentIdea, CalendarEvent, UserPreferences, Platform, ScheduledContent } from '@/types';

interface Store {
  contentIdeas: ContentIdea[];
  scheduledContent: ScheduledContent[];
  calendarEvents: CalendarEvent[];
  userPreferences: UserPreferences;
  setContentIdeas: (ideas: ContentIdea[]) => void;
  addContentIdea: (idea: ContentIdea) => void;
  setCalendarEvents: (events: CalendarEvent[]) => void;
  addCalendarEvent: (event: CalendarEvent) => void;
  setUserPreferences: (preferences: UserPreferences) => void;
  addScheduledContent: (content: ScheduledContent) => void;
  removeScheduledContent: (contentId: string, platform: Platform, date: string) => void;
}

const defaultPreferences: UserPreferences = {
  niche: '',
  selectedPlatforms: [],
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
};

export const useStore = create<Store>((set) => ({
  contentIdeas: [],
  scheduledContent: [],
  calendarEvents: [],
  userPreferences: defaultPreferences,
  
  setContentIdeas: (ideas) => set({ contentIdeas: ideas }),
  addContentIdea: (idea) => set((state) => ({ 
    contentIdeas: [...state.contentIdeas, idea] 
  })),
  
  setCalendarEvents: (events) => set({ calendarEvents: events }),
  addCalendarEvent: (event) => set((state) => ({ 
    calendarEvents: [...state.calendarEvents, event] 
  })),
  
  setUserPreferences: (preferences) => set({ userPreferences: preferences }),

  addScheduledContent: (content) => set((state) => ({
    scheduledContent: [...state.scheduledContent, content],
    calendarEvents: [...state.calendarEvents, {
      id: content.id,
      title: content.content.title,
      start: `${content.date}T${content.content.variations[0].suggestedTime}`,
      platform: content.platform
    }]
  })),

  removeScheduledContent: (contentId, platform, date) => set((state) => ({
    scheduledContent: state.scheduledContent.filter(
      (item) => !(item.content.id === contentId && item.platform === platform && item.date === date)
    ),
    calendarEvents: state.calendarEvents.filter(
      (event) => event.id !== `${contentId}-${platform}-${date}`
    )
  })),
})); 