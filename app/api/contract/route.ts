import { NextRequest, NextResponse } from 'next/server';
import { generateContract } from '@/lib/ai';
import { ContractInput } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body: Partial<ContractInput> = await request.json();

    const required: (keyof ContractInput)[] = [
      'clientName',
      'freelancerName',
      'projectDescription',
      'totalPrice',
      'paymentTerms',
      'deadline',
      'revisionsAllowed',
    ];

    for (const field of required) {
      if (body[field] === undefined || body[field] === null || body[field] === '') {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const contract = await generateContract(body as ContractInput);

    return NextResponse.json(contract, {
      headers: {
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
