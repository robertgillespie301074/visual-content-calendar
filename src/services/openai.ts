import OpenAI from 'openai';
import { ContentIdea, Platform } from '@/types';
import { v4 as uuidv4 } from 'uuid';

const systemPrompt = `You are a professional content strategist helping to generate engaging social media content ideas.
Focus on creating high-quality content optimized for each platform:
- Instagram: Visual-first, storytelling
- LinkedIn: Professional insights
- Twitter: Concise, engaging
- Facebook: Community-focused
- TikTok: Trendy, entertaining

Respond with exactly this JSON format:
{
  "contentIdeas": [
    {
      "title": "Hook",
      "description": "Brief approach description",
      "variations": [
        {
          "platform": "Platform name",
          "content": "Platform-optimized content",
          "suggestedTime": "Posting time"
        }
      ]
    }
  ]
}`;

export async function generateAIContentIdeas(niche: string, selectedPlatforms: Platform[]): Promise<ContentIdea[]> {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const userPrompt = `Generate 1 unique content idea for the "${niche}" niche.
Create variations specifically for these platforms: ${selectedPlatforms.join(', ')}.
Include relevant formatting and hashtags for each platform.
Keep responses focused and engaging while maintaining quality.`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.7,
      response_format: { type: "json_object" },
      max_tokens: 3000
    });

    const response = JSON.parse(completion.choices[0].message.content || '{"contentIdeas": []}');
    
    return response.contentIdeas.map((idea: any) => ({
      id: uuidv4(),
      title: idea.title,
      description: idea.description,
      platforms: selectedPlatforms,
      variations: selectedPlatforms.map(platform => {
        const variation = idea.variations.find((v: any) => v.platform === platform) || {
          content: `${platform} content for ${idea.title}`,
          suggestedTime: '9:00'
        };
        
        return {
          id: uuidv4(),
          platform,
          content: variation.content,
          suggestedTime: variation.suggestedTime
        };
      }),
      niche
    }));
  } catch (error) {
    console.error('Error generating content ideas:', error);
    throw new Error('Failed to generate content ideas');
  }
} 