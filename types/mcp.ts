export interface MCPRoute {
  path: string;
  type: 'static' | 'dynamic' | 'api';
  cacheStatus: 'cached' | 'dynamic' | 'error';
  renderStrategy: 'SSR' | 'SSG' | 'ISR' | 'Client';
  lastBuildTime?: string;
  metadata?: {
    title?: string;
    description?: string;
  };
}

export interface MCPError {
  id: string;
  message: string;
  stackTrace: string;
  route: string;
  timestamp: string;
  frequency: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface MCPCacheInfo {
  route: string;
  isCached: boolean;
  hitRatio?: number;
  missRatio?: number;
  revalidationTime?: number;
  cacheSize?: string;
}

export interface MCPPerformanceMetrics {
  buildTime: number;
  routeResponseTimes: Record<string, number>;
  bundleSize: number;
  coreWebVitals: {
    lcp: number;
    fid: number;
    cls: number;
  };
  timestamp: string;
}

export interface MCPTool {
  name: string;
  description: string;
  parameters: Record<string, any>;
}

export interface MCPServerStatus {
  connected: boolean;
  version: string;
  tools: MCPTool[];
  lastPing?: string;
}
