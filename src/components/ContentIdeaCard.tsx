import { useState } from 'react';
import { ContentIdea, Platform } from '@/types';

interface ContentIdeaCardProps {
  idea: ContentIdea;
  onSchedule: (variationId: string, date: string) => void;
}

export function ContentIdeaCard({ idea, onSchedule }: ContentIdeaCardProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>('Instagram');
  const [isExpanded, setIsExpanded] = useState(false);

  const selectedVariation = idea.variations.find(v => v.platform === selectedPlatform);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-semibold mb-3">{idea.title}</h3>
      <p className="text-gray-600 mb-4">{idea.description}</p>

      {/* Platform Selector */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {idea.variations.map(variation => (
          <button
            key={variation.platform}
            onClick={() => setSelectedPlatform(variation.platform)}
            className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${
              selectedPlatform === variation.platform
                ? 'bg-purple-100 text-purple-700'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {variation.platform}
          </button>
        ))}
      </div>

      {/* Content Preview */}
      {selectedVariation && (
        <div className="mb-4">
          <div 
            className={`text-gray-800 whitespace-pre-wrap ${
              !isExpanded ? 'line-clamp-3' : ''
            }`}
          >
            {selectedVariation.content}
          </div>
          {selectedVariation.content.length > 150 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-purple-600 text-sm mt-2 hover:underline"
            >
              {isExpanded ? 'Show less' : 'Show more'}
            </button>
          )}
        </div>
      )}

      {/* Scheduling */}
      {selectedVariation && (
        <div className="flex items-center justify-between text-sm">
          <div className="text-gray-600">
            Suggested time: {selectedVariation.suggestedTime}
          </div>
          <button
            onClick={() => onSchedule(selectedVariation.id, new Date().toISOString())}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Schedule Post
          </button>
        </div>
      )}
    </div>
  );
} 