'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Platform, ContentIdea } from '@/types';
import { ContentCard } from '@/components/Calendar/ContentCard';
import { Calendar } from '@/components/Calendar/Calendar';
import { startOfDay } from 'date-fns';

interface ScheduleFormState {
  date: string;
  time: string;
  content: string;
}

const platformsList: Platform[] = ['Instagram', 'LinkedIn', 'Twitter', 'Facebook', 'TikTok'];

export default function Dashboard() {
  const [niche, setNiche] = useState('');
  const [contentIdeas, setContentIdeas] = useState<ContentIdea[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [view, setView] = useState<'week' | 'month'>('week');
  const { userPreferences, setUserPreferences, addScheduledContent, scheduledContent } = useStore();
  const [expandedContent, setExpandedContent] = useState<Record<string, boolean>>({});
  const [showScheduler, setShowScheduler] = useState<Platform | null>(null);
  const [scheduleForm, setScheduleForm] = useState<ScheduleFormState>({
    date: new Date().toISOString().split('T')[0],
    time: '09:00',
    content: ''
  });

  const handleGenerateIdeas = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (userPreferences.selectedPlatforms.length === 0) {
      setError('Please select at least one platform');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          niche,
          platforms: userPreferences.selectedPlatforms 
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to generate content ideas');
      }

      const data = await response.json();
      setContentIdeas(data.contentIdeas);
      setUserPreferences({
        ...userPreferences,
        niche,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate content ideas');
      setContentIdeas([]);
    } finally {
      setIsLoading(false);
    }
  };

  function togglePlatform(platform: Platform) {
    const newPlatforms = userPreferences.selectedPlatforms.includes(platform)
      ? userPreferences.selectedPlatforms.filter((p: Platform) => p !== platform)
      : [...userPreferences.selectedPlatforms, platform];
    
    setUserPreferences({
      ...userPreferences,
      selectedPlatforms: newPlatforms,
    });
  }

  // Filter content ideas based on selected platforms
  const filteredContentIdeas = contentIdeas.filter(idea => 
    idea.platforms.some(platform => 
      userPreferences.selectedPlatforms.includes(platform)
    )
  );

  const toggleContent = (platform: Platform) => {
    setExpandedContent(prev => ({
      ...prev,
      [platform]: !prev[platform]
    }));
  };

  const handleSchedule = (platform: Platform, content: string) => {
    setShowScheduler(platform);
    setScheduleForm(prev => ({
      ...prev,
      content: content
    }));
  };

  const handleScheduleSubmit = (platform: Platform) => {
    const selectedDate = startOfDay(new Date(scheduleForm.date));
    const dateString = selectedDate.toISOString().split('T')[0];
    const [hours, minutes] = scheduleForm.time.split(':');
    const paddedTime = `${hours.padStart(2, '0')}:${(minutes || '00').padStart(2, '0')}`;

    // Find the original idea and variation
    const idea = filteredContentIdeas[0];
    const variation = idea.variations.find(v => v.platform === platform);
    if (!variation) return;

    const updatedVariation = {
      ...variation,
      content: scheduleForm.content,
      suggestedTime: paddedTime
    };

    const contentId = `${idea.id}-${platform}-${dateString}`;
    
    addScheduledContent({
      id: contentId,
      date: dateString,
      platform,
      content: {
        ...idea,
        title: idea.title,
        id: idea.id,
        variations: [updatedVariation]
      }
    });

    setShowScheduler(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Content Generation Section */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h1 className="text-2xl font-bold mb-6">Content Calendar Generator</h1>
        <div className="text-gray-600 mb-8">
          <p className="mb-2">Follow these steps to generate your content:</p>
          <ol className="list-decimal list-inside space-y-2">
            <li>Select the platforms you want to create content for</li>
            <li>Enter your niche or topic</li>
            <li>Click "Generate Ideas" to create platform-specific content</li>
          </ol>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Platform Selection */}
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">1. Select Platforms</h2>
              <span className="text-sm text-gray-500">
                {userPreferences.selectedPlatforms.length} selected
              </span>
            </div>
            <p className="text-gray-600 mb-4">
              Choose the platforms you want to generate content for. Each idea will be optimized for your selected platforms.
            </p>
            <div className="flex flex-wrap gap-3">
              {platformsList.map((platform) => (
                <button
                  key={platform}
                  onClick={() => togglePlatform(platform)}
                  className={`px-4 py-2 rounded-lg border transition-all ${
                    userPreferences.selectedPlatforms.includes(platform)
                      ? 'bg-purple-100 border-purple-500 text-purple-700 shadow-sm'
                      : 'border-gray-300 hover:border-purple-500 hover:bg-purple-50'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {platform}
                    {userPreferences.selectedPlatforms.includes(platform) && (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Generate Content Form */}
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold mb-4">2. Enter Your Niche</h2>
            <form onSubmit={handleGenerateIdeas} className="space-y-4">
              <div>
                <label className="block mb-2 text-gray-600">
                  What topic or niche do you create content about?
                </label>
                <input
                  type="text"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  placeholder="e.g., fitness coaching, digital marketing"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  disabled={isLoading}
                />
                <p className="mt-2 text-sm text-gray-500">Be specific for better results</p>
              </div>
              <button
                type="submit"
                className={`w-full px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors ${
                  isLoading || userPreferences.selectedPlatforms.length === 0 || !niche.trim()
                    ? 'opacity-50 cursor-not-allowed'
                    : ''
                }`}
                disabled={isLoading || userPreferences.selectedPlatforms.length === 0 || !niche.trim()}
              >
                <span className="flex items-center justify-center gap-2">
                  <span>3. Generate Ideas</span>
                  {!isLoading && userPreferences.selectedPlatforms.length > 0 && niche.trim() && (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                    </svg>
                  )}
                </span>
              </button>
              {error && (
                <p className="mt-2 text-red-600 text-sm">{error}</p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="text-center py-8 bg-white rounded-lg shadow-md">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Generating creative content ideas using AI...</p>
          <p className="text-sm text-gray-500 mt-2">Creating content ideas optimized for {userPreferences.selectedPlatforms.join(', ')}</p>
        </div>
      )}

      {/* Generated Content Ideas */}
      {!isLoading && filteredContentIdeas.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredContentIdeas[0].variations.map((variation) => (
            <div key={variation.platform} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">{variation.platform}</h2>
                <button
                  onClick={() => handleSchedule(variation.platform, variation.content)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 text-purple-600 hover:bg-purple-100 rounded-full text-sm font-medium transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Schedule
                </button>
              </div>
              
              <div className={`text-gray-600 ${!expandedContent[variation.platform] ? 'line-clamp-4' : ''}`}>
                {variation.content}
              </div>
              
              {variation.content.length > 150 && (
                <button
                  onClick={() => toggleContent(variation.platform)}
                  className="text-purple-600 text-sm mt-4 hover:text-purple-700 transition-colors"
                >
                  {expandedContent[variation.platform] ? 'Show less' : 'Show more'}
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Scheduling Modal */}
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
                onClick={() => handleScheduleSubmit(showScheduler)}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
              >
                Schedule Post
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Calendar Section */}
      <div className="bg-white rounded-lg shadow-md">
        <Calendar
          view={view}
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
          scheduledContent={scheduledContent}
        />
      </div>
    </div>
  );
} 