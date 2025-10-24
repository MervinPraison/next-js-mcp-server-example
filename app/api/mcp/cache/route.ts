import { NextResponse } from 'next/server';
import { getRealCacheInfo } from '@/lib/real-data';

export async function GET() {
  const cacheInfo = await getRealCacheInfo();
  return NextResponse.json(cacheInfo);
}
