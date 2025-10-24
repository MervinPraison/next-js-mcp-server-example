import { NextResponse } from 'next/server';
import { getRealPerformanceMetrics } from '@/lib/real-data';

export async function GET() {
  const metrics = await getRealPerformanceMetrics();
  return NextResponse.json(metrics);
}
