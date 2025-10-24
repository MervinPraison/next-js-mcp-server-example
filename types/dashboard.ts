export interface DashboardStats {
  totalRoutes: number;
  cachedRoutes: number;
  dynamicRoutes: number;
  apiRoutes: number;
  totalErrors: number;
  criticalErrors: number;
  averageResponseTime: number;
  cacheHitRatio: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  toolCalls?: ToolCall[];
}

export interface ToolCall {
  name: string;
  arguments: Record<string, any>;
  result?: any;
}
