import { NextResponse } from 'next/server';
import { getRealRoutes } from '@/lib/real-data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const path = searchParams.get('path');

  const routes = await getRealRoutes();

  if (path) {
    const route = routes.find(r => r.path === path);
    if (!route) {
      return NextResponse.json({ error: 'Route not found' }, { status: 404 });
    }
    return NextResponse.json(route);
  }

  return NextResponse.json(routes);
}
