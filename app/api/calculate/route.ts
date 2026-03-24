import { NextRequest, NextResponse } from 'next/server';
import { calculatePrice } from '@/lib/calculator';
import { CalculatorInput } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body: Partial<CalculatorInput> = await request.json();

    // Validate required fields
    const required: (keyof CalculatorInput)[] = [
      'monthlyGoal',
      'weeklyHours',
      'experienceLevel',
      'projectComplexity',
      'urgency',
      'monthlyExpenses',
    ];

    for (const field of required) {
      if (body[field] === undefined || body[field] === null) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const input = body as CalculatorInput;

    // Validate experience level
    if (!['beginner', 'intermediate', 'expert'].includes(input.experienceLevel)) {
      return NextResponse.json(
        { error: 'Invalid experienceLevel. Must be beginner, intermediate, or expert.' },
        { status: 400 }
      );
    }

    // Validate complexity
    if (!['simple', 'medium', 'complex'].includes(input.projectComplexity)) {
      return NextResponse.json(
        { error: 'Invalid projectComplexity. Must be simple, medium, or complex.' },
        { status: 400 }
      );
    }

    // Validate urgency
    if (!['normal', 'fast', 'rush'].includes(input.urgency)) {
      return NextResponse.json(
        { error: 'Invalid urgency. Must be normal, fast, or rush.' },
        { status: 400 }
      );
    }

    const result = calculatePrice(input);
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
