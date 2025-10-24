import { MCPRoute, MCPError, MCPCacheInfo, MCPPerformanceMetrics } from '@/types/mcp';

// Mock data generators for development
export function generateMockRoutes(): MCPRoute[] {
  return [
    {
      path: '/',
      type: 'static',
      cacheStatus: 'cached',
      renderStrategy: 'SSG',
      lastBuildTime: new Date().toISOString(),
      metadata: {
        title: 'AI Developer Dashboard',
        description: 'Monitor your Next.js app with AI-powered insights',
      },
    },
    {
      path: '/api/mcp/routes',
      type: 'api',
      cacheStatus: 'dynamic',
      renderStrategy: 'SSR',
      lastBuildTime: new Date().toISOString(),
    },
    {
      path: '/api/mcp/errors',
      type: 'api',
      cacheStatus: 'dynamic',
      renderStrategy: 'SSR',
      lastBuildTime: new Date().toISOString(),
    },
    {
      path: '/api/chat',
      type: 'api',
      cacheStatus: 'dynamic',
      renderStrategy: 'SSR',
      lastBuildTime: new Date().toISOString(),
    },
    {
      path: '/mcp-config',
      type: 'static',
      cacheStatus: 'cached',
      renderStrategy: 'SSG',
      lastBuildTime: new Date().toISOString(),
      metadata: {
        title: 'MCP Configuration',
        description: 'Configure Model Context Protocol settings',
      },
    },
    {
      path: '/routes/[slug]',
      type: 'dynamic',
      cacheStatus: 'dynamic',
      renderStrategy: 'SSR',
      lastBuildTime: new Date().toISOString(),
    },
    {
      path: '/settings',
      type: 'static',
      cacheStatus: 'cached',
      renderStrategy: 'SSG',
      lastBuildTime: new Date().toISOString(),
    },
  ];
}

export function generateMockErrors(): MCPError[] {
  return [
    {
      id: '1',
      message: 'Failed to fetch data from API',
      stackTrace: 'Error: Failed to fetch\n  at fetchData (api/data.ts:10:15)\n  at async handler (api/route.ts:5:20)',
      route: '/api/data',
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      frequency: 3,
      severity: 'medium',
    },
    {
      id: '2',
      message: 'Hydration error in component',
      stackTrace: 'Error: Hydration failed\n  at Component (components/Card.tsx:15:10)',
      route: '/',
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      frequency: 1,
      severity: 'low',
    },
  ];
}

export function generateMockCacheInfo(): MCPCacheInfo[] {
  return [
    {
      route: '/',
      isCached: true,
      hitRatio: 0.95,
      missRatio: 0.05,
      revalidationTime: 3600,
      cacheSize: '2.5 MB',
    },
    {
      route: '/api/mcp/routes',
      isCached: false,
      hitRatio: 0,
      missRatio: 1,
    },
    {
      route: '/mcp-config',
      isCached: true,
      hitRatio: 0.88,
      missRatio: 0.12,
      revalidationTime: 1800,
      cacheSize: '1.2 MB',
    },
  ];
}

export function generateMockPerformanceMetrics(): MCPPerformanceMetrics {
  return {
    buildTime: 12.5,
    routeResponseTimes: {
      '/': 45,
      '/api/mcp/routes': 120,
      '/api/mcp/errors': 85,
      '/mcp-config': 38,
    },
    bundleSize: 245000,
    coreWebVitals: {
      lcp: 1.2,
      fid: 50,
      cls: 0.05,
    },
    timestamp: new Date().toISOString(),
  };
}
