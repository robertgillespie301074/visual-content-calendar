import { NextResponse } from 'next/server';
import { generateAIContentIdeas } from '@/services/openai';
import { Platform } from '@/types';

export async function POST(request: Request) {
  try {
    const { niche, platforms } = await request.json();

    if (!niche) {
      return NextResponse.json(
        { error: 'Niche is required' },
        { status: 400 }
      );
    }

    if (!platforms || !Array.isArray(platforms) || platforms.length === 0) {
      return NextResponse.json(
        { error: 'At least one platform must be selected' },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key is not configured' },
        { status: 500 }
      );
    }

    const contentIdeas = await generateAIContentIdeas(niche, platforms as Platform[]);
    return NextResponse.json({ contentIdeas });
  } catch (error) {
    console.error('Error in generate route:', error);
    return NextResponse.json(
      { error: 'Failed to generate content ideas' },
      { status: 500 }
    );
  }
} 