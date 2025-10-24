import { NextResponse } from 'next/server';
import { getRealErrors } from '@/lib/real-data';

export async function GET() {
  const errors = await getRealErrors();
  return NextResponse.json(errors);
}
