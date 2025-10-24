'use client';

import { MCPRoute } from '@/types/mcp';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getStatusBadgeVariant } from '@/lib/utils';
import { FileCode, Zap, Database } from 'lucide-react';

interface RouteInspectorProps {
  routes: MCPRoute[];
}

export function RouteInspector({ routes }: RouteInspectorProps) {
  const getRouteIcon = (type: string) => {
    switch (type) {
      case 'api':
        return <Database className="w-4 h-4" />;
      case 'dynamic':
        return <Zap className="w-4 h-4" />;
      default:
        return <FileCode className="w-4 h-4" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Route Inspector</CardTitle>
        <CardDescription>All routes in your Next.js application</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {routes.map((route, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="p-2 bg-primary/10 rounded-md">
                  {getRouteIcon(route.type)}
                </div>
                <div className="flex-1">
                  <div className="font-mono text-sm font-medium">{route.path}</div>
                  {route.metadata?.title && (
                    <div className="text-xs text-muted-foreground mt-1">
                      {route.metadata.title}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={getStatusBadgeVariant(route.cacheStatus)}>
                  {route.cacheStatus}
                </Badge>
                <Badge variant="outline">{route.renderStrategy}</Badge>
                <Badge variant="secondary">{route.type}</Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
