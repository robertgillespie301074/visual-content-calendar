export type Platform = 'Instagram' | 'LinkedIn' | 'Twitter' | 'Facebook' | 'TikTok';

export interface ContentVariation {
  platform: Platform;
  content: string;
  suggestedTime?: string;
}

export interface ContentIdea {
  id: string;
  title: string;
  variations: ContentVariation[];
}

export interface ScheduledContent {
  date: string;
  content: ContentIdea;
} 