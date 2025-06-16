import { ContentIdea, Platform } from '@/types';
import { v4 as uuidv4 } from 'uuid';

const platformFormats = {
  Instagram: {
    prefix: '📸 ',
    maxLength: 2200,
    hashtagStyle: 'bottom',
    style: 'visual',
  },
  LinkedIn: {
    prefix: '💼 ',
    maxLength: 3000,
    hashtagStyle: 'inline',
    style: 'professional',
  },
  Twitter: {
    prefix: '🐦 ',
    maxLength: 280,
    hashtagStyle: 'inline',
    style: 'concise',
  },
  Facebook: {
    prefix: '👥 ',
    maxLength: 63206,
    hashtagStyle: 'minimal',
    style: 'conversational',
  },
  TikTok: {
    prefix: '🎵 ',
    maxLength: 2200,
    hashtagStyle: 'bottom',
    style: 'entertaining',
  },
};

// Content templates for different niches
const nicheTemplates: Record<string, {
  topics: string[];
  angles: string[];
  formats: string[];
  hooks: string[];
}> = {
  'fitness coaching': {
    topics: [
      'workout routines',
      'nutrition tips',
      'mindset and motivation',
      'recovery techniques',
      'fitness myths',
      'progress tracking',
      'equipment guides',
      'lifestyle habits',
    ],
    angles: [
      'beginner-friendly',
      'time-saving',
      'science-based',
      'common mistakes',
      'expert tips',
      'transformation stories',
      'myth-busting',
      'quick wins',
    ],
    formats: [
      'How-to guide',
      'Quick tips',
      'Myth vs Fact',
      'Day in the life',
      'Before and After',
      'Tutorial',
      'Q&A',
      'Challenge',
    ],
    hooks: [
      'Transform your {topic} with these {angle} tips',
      'The truth about {topic} that nobody tells you',
      '{angle} {topic} secrets revealed',
      'Why your {topic} isn\'t working (and how to fix it)',
      'Master your {topic} with this {angle} approach',
    ],
  },
  'digital marketing': {
    topics: [
      'social media strategy',
      'content marketing',
      'SEO techniques',
      'email campaigns',
      'analytics',
      'paid advertising',
      'brand building',
      'lead generation',
    ],
    angles: [
      'ROI-focused',
      'data-driven',
      'trending',
      'case study',
      'industry secrets',
      'strategic',
      'automated',
      'organic growth',
    ],
    formats: [
      'Strategy breakdown',
      'Case study',
      'Tool review',
      'Step-by-step guide',
      'Industry analysis',
      'Expert interview',
      'Trend report',
      'Checklist',
    ],
    hooks: [
      'Boost your {topic} with these {angle} strategies',
      'The {angle} guide to mastering {topic}',
      'How we achieved 10x {topic} results using {angle} methods',
      '{topic} secrets that {angle} experts use',
      'Revolutionary {angle} approach to {topic}',
    ],
  },
  'e-commerce': {
    topics: [
      'product photography',
      'customer service',
      'inventory management',
      'shipping optimization',
      'product descriptions',
      'pricing strategy',
      'marketplace optimization',
      'customer retention',
    ],
    angles: [
      'conversion-focused',
      'customer-centric',
      'profit-maximizing',
      'automation',
      'scaling tactics',
      'optimization tips',
      'psychological',
      'analytical',
    ],
    formats: [
      'Success story',
      'Platform comparison',
      'optimization guide',
      'Automation tutorial',
      'Analytics deep-dive',
      'Tool stack reveal',
      'Process breakdown',
      'ROI analysis',
    ],
    hooks: [
      'Scale your {topic} with these {angle} tactics',
      'The ultimate {angle} guide to {topic}',
      'How to optimize your {topic} using {angle} methods',
      'Transform your {topic} with this {angle} strategy',
      'The secret to {angle} {topic} success',
    ],
  },
};

function generateVariation(baseContent: string, platform: Platform): string {
  const format = platformFormats[platform];
  let content = baseContent;

  // Adapt content based on platform style
  switch (format.style) {
    case 'concise':
      content = content.split('.')[0] + '.'; // First sentence only
      break;
    case 'professional':
      content = `${content}\n\nWould love to hear your thoughts on this. #${content.split(' ')[0]} #Professional`;
      break;
    case 'visual':
      content = `${content}\n\n📸 Save this post for later!\n\n#ContentCreator #DigitalMarketing`;
      break;
    case 'conversational':
      content = `Hey everyone! 👋\n\n${content}\n\nWhat do you think about this? Let me know in the comments! 💭`;
      break;
    case 'entertaining':
      content = `🔥 ${content}\n\nFollow for more tips! ✨\n\n#trending #viral`;
      break;
  }

  return format.prefix + content.slice(0, format.maxLength);
}

function generateContentIdea(niche: string, templates: typeof nicheTemplates): ContentIdea {
  const nicheData = templates[niche.toLowerCase()] || templates['digital marketing'];
  
  // Randomly select components
  const topic = nicheData.topics[Math.floor(Math.random() * nicheData.topics.length)];
  const angle = nicheData.angles[Math.floor(Math.random() * nicheData.angles.length)];
  const format = nicheData.formats[Math.floor(Math.random() * nicheData.formats.length)];
  const hook = nicheData.hooks[Math.floor(Math.random() * nicheData.hooks.length)]
    .replace('{topic}', topic)
    .replace('{angle}', angle);

  const baseContent = `${hook}. Here's a ${angle} approach to improving your ${topic} that will transform your results.`;

  const variations = Object.keys(platformFormats).map(platform => ({
    id: uuidv4(),
    content: generateVariation(baseContent, platform as Platform),
    platform: platform as Platform,
    suggestedTime: `${Math.floor(Math.random() * 12 + 8)}:00`,
  }));

  return {
    id: uuidv4(),
    title: hook,
    description: `${format} about ${topic} with a ${angle} perspective`,
    variations,
    niche,
  };
}

export function generateContentIdeas(niche: string): ContentIdea[] {
  return Array.from({ length: 10 }, () => generateContentIdea(niche, nicheTemplates));
} 