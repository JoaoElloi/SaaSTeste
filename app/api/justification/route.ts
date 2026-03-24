import { NextRequest, NextResponse } from 'next/server';
import { generateJustification } from '@/lib/ai';
import { JustificationInput } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body: Partial<JustificationInput> = await request.json();

    const required: (keyof JustificationInput)[] = [
      'adjustedHourlyRate',
      'experienceLevel',
      'projectComplexity',
      'urgency',
      'tone',
      'projectDescription',
    ];

    for (const field of required) {
      if (body[field] === undefined || body[field] === null || body[field] === '') {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    if (!['formal', 'friendly', 'persuasive'].includes(body.tone!)) {
      return NextResponse.json(
        { error: 'Invalid tone. Must be formal, friendly, or persuasive.' },
        { status: 400 }
      );
    }

    const text = await generateJustification(body as JustificationInput);

    return new NextResponse(text, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain',
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
    }
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
