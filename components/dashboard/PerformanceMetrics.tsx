'use client';

import { MCPPerformanceMetrics } from '@/types/mcp';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, Clock, Package, Gauge } from 'lucide-react';
import { formatBytes } from '@/lib/utils';

interface PerformanceMetricsProps {
  metrics: MCPPerformanceMetrics;
}

export function PerformanceMetrics({ metrics }: PerformanceMetricsProps) {
  const getWebVitalStatus = (metric: string, value: number) => {
    if (metric === 'lcp') {
      return value <= 2.5 ? 'text-green-500' : value <= 4 ? 'text-yellow-500' : 'text-red-500';
    }
    if (metric === 'fid') {
      return value <= 100 ? 'text-green-500' : value <= 300 ? 'text-yellow-500' : 'text-red-500';
    }
    if (metric === 'cls') {
      return value <= 0.1 ? 'text-green-500' : value <= 0.25 ? 'text-yellow-500' : 'text-red-500';
    }
    return 'text-gray-500';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Performance Metrics</CardTitle>
        <CardDescription>Build and runtime performance data</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Clock className="w-4 h-4" />
              <span>Build Time</span>
            </div>
            <div className="text-2xl font-bold">{metrics.buildTime.toFixed(1)}s</div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Package className="w-4 h-4" />
              <span>Bundle Size</span>
            </div>
            <div className="text-2xl font-bold">{formatBytes(metrics.bundleSize)}</div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Gauge className="w-4 h-4" />
              <span>LCP</span>
            </div>
            <div className={`text-2xl font-bold ${getWebVitalStatus('lcp', metrics.coreWebVitals.lcp)}`}>
              {metrics.coreWebVitals.lcp.toFixed(2)}s
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Activity className="w-4 h-4" />
              <span>CLS</span>
            </div>
            <div className={`text-2xl font-bold ${getWebVitalStatus('cls', metrics.coreWebVitals.cls)}`}>
              {metrics.coreWebVitals.cls.toFixed(3)}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-medium">Route Response Times</h4>
          <div className="space-y-2">
            {Object.entries(metrics.routeResponseTimes).map(([route, time]) => (
              <div key={route} className="flex items-center justify-between text-sm">
                <span className="font-mono text-muted-foreground">{route}</span>
                <span className="font-medium">{time.toFixed(1)}ms</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
