import { mcpClient } from '@/lib/mcp-client';
import { RouteInspector } from '@/components/dashboard/RouteInspector';
import { ErrorMonitor } from '@/components/dashboard/ErrorMonitor';
import { CacheAnalyzer } from '@/components/dashboard/CacheAnalyzer';
import { PerformanceMetrics } from '@/components/dashboard/PerformanceMetrics';
import { AIChat } from '@/components/dashboard/AIChat';
import { StatsOverview } from '@/components/dashboard/StatsOverview';
import { DashboardStats } from '@/types/dashboard';

async function getDashboardData() {
  const [routes, errors, cacheInfo, metrics] = await Promise.all([
    mcpClient.getRoutes(),
    mcpClient.getErrors(),
    mcpClient.getCacheStatus(),
    mcpClient.getPerformanceMetrics(),
  ]);

  const stats: DashboardStats = {
    totalRoutes: routes.length,
    cachedRoutes: routes.filter(r => r.cacheStatus === 'cached').length,
    dynamicRoutes: routes.filter(r => r.type === 'dynamic').length,
    apiRoutes: routes.filter(r => r.type === 'api').length,
    totalErrors: errors.length,
    criticalErrors: errors.filter(e => e.severity === 'critical' || e.severity === 'high').length,
    averageResponseTime: metrics ? 
      Math.round(Object.values(metrics.routeResponseTimes).reduce((a, b) => a + b, 0) / Object.values(metrics.routeResponseTimes).length) : 0,
    cacheHitRatio: cacheInfo.length > 0 ?
      cacheInfo.reduce((acc, info) => acc + (info.hitRatio || 0), 0) / cacheInfo.length : 0,
  };

  return { routes, errors, cacheInfo, metrics, stats };
}

export default async function Home() {
  const { routes, errors, cacheInfo, metrics, stats } = await getDashboardData();

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">
          Monitor your Next.js application with AI-powered insights
        </p>
      </div>

      <StatsOverview stats={stats} />

      <div className="grid gap-6 lg:grid-cols-2">
        <RouteInspector routes={routes} />
        <ErrorMonitor errors={errors} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <CacheAnalyzer cacheInfo={cacheInfo} />
        {metrics && <PerformanceMetrics metrics={metrics} />}
      </div>

      <AIChat />
    </div>
  );
}
