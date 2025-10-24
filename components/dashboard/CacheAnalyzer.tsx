'use client';

import { MCPCacheInfo } from '@/types/mcp';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle } from 'lucide-react';

interface CacheAnalyzerProps {
  cacheInfo: MCPCacheInfo[];
}

export function CacheAnalyzer({ cacheInfo }: CacheAnalyzerProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Cache Analyzer</CardTitle>
        <CardDescription>Caching strategies and performance</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {cacheInfo.map((info, index) => (
            <div
              key={index}
              className="border rounded-lg p-4 hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {info.isCached ? (
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                  ) : (
                    <XCircle className="w-4 h-4 text-gray-400" />
                  )}
                  <span className="font-mono text-sm font-medium">{info.route}</span>
                </div>
                <Badge variant={info.isCached ? 'default' : 'outline'}>
                  {info.isCached ? 'Cached' : 'Dynamic'}
                </Badge>
              </div>
              
              {info.isCached && (
                <div className="grid grid-cols-2 gap-4 text-xs">
                  {info.hitRatio !== undefined && (
                    <div>
                      <div className="text-muted-foreground">Hit Ratio</div>
                      <div className="font-medium text-green-600">
                        {(info.hitRatio * 100).toFixed(1)}%
                      </div>
                    </div>
                  )}
                  {info.missRatio !== undefined && (
                    <div>
                      <div className="text-muted-foreground">Miss Ratio</div>
                      <div className="font-medium text-yellow-600">
                        {(info.missRatio * 100).toFixed(1)}%
                      </div>
                    </div>
                  )}
                  {info.revalidationTime && (
                    <div>
                      <div className="text-muted-foreground">Revalidation</div>
                      <div className="font-medium">{info.revalidationTime}s</div>
                    </div>
                  )}
                  {info.cacheSize && (
                    <div>
                      <div className="text-muted-foreground">Cache Size</div>
                      <div className="font-medium">{info.cacheSize}</div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
