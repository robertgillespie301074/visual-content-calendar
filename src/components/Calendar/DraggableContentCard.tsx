import { useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { ContentIdea, Platform } from '@/types';
import { PlatformIcon } from '@/components/PlatformIcon';

interface DraggableContentCardProps {
  idea: ContentIdea;
  selectedPlatform?: string;
}

function PlatformButton({ 
  platform, 
  isSelected, 
  onClick 
}: { 
  platform: Platform; 
  isSelected: boolean; 
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors
        ${isSelected
          ? 'bg-purple-100 text-purple-700 ring-1 ring-purple-400'
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}
      `}
    >
      <PlatformIcon platform={platform} className="w-3.5 h-3.5" />
      <span>{platform}</span>
    </button>
  );
}

export function DraggableContentCard({ idea, selectedPlatform: initialPlatform }: DraggableContentCardProps) {
  const [currentPlatform, setCurrentPlatform] = useState<Platform>(
    (initialPlatform as Platform) || idea.variations[0].platform
  );
  
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: idea.id,
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  const selectedVariation = idea.variations.find(v => v.platform === currentPlatform) || idea.variations[0];

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        p-4 bg-white rounded-lg border shadow-sm cursor-move transition-all
        ${isDragging 
          ? 'opacity-50 border-purple-300 shadow-lg ring-2 ring-purple-500 ring-opacity-50' 
          : 'border-gray-200 hover:border-purple-300 hover:shadow'}
      `}
    >
      <div className="font-medium text-gray-900 mb-2">
        {idea.title}
      </div>
      
      <div className="text-sm text-gray-600 mb-3">
        {selectedVariation.content}
      </div>

      <div className="flex flex-wrap gap-2" onClick={e => e.stopPropagation()}>
        {idea.variations.map((variation) => (
          <PlatformButton
            key={variation.platform}
            platform={variation.platform}
            isSelected={variation.platform === currentPlatform}
            onClick={() => setCurrentPlatform(variation.platform)}
          />
        ))}
      </div>

      <div className="mt-3 text-xs text-gray-500 flex items-center">
        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Suggested time: {selectedVariation.suggestedTime}
      </div>
    </div>
  );
} 