export type Platform = 'Instagram' | 'LinkedIn' | 'Twitter' | 'Facebook' | 'TikTok';

export interface ContentVariation {
  platform: Platform;
  content: string;
  suggestedTime?: string;
}

export interface ContentIdea {
  id: string;
  title: string;
  description: string;
  platforms: Platform[];
  variations: {
    platform: Platform;
    content: string;
    suggestedTime: string;
  }[];
  scheduledDate?: string;
  niche: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  platform: Platform;
}

export interface UserPreferences {
  niche: string;
  selectedPlatforms: Platform[];
  timezone: string;
}

export interface ScheduledContent {
  id: string;
  date: string;
  platform: Platform;
  content: ContentIdea;
} 