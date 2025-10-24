import { MCPRoute, MCPError, MCPCacheInfo, MCPPerformanceMetrics, MCPServerStatus } from '@/types/mcp';

// MCP Client utilities for interacting with the MCP server
export class MCPClient {
  private baseUrl: string;

  constructor(baseUrl: string = 'http://localhost:3000') {
    this.baseUrl = baseUrl;
  }

  async getRoutes(): Promise<MCPRoute[]> {
    try {
      const response = await fetch(`${this.baseUrl}/api/mcp/routes`);
      if (!response.ok) throw new Error('Failed to fetch routes');
      return await response.json();
    } catch (error) {
      console.error('Error fetching routes:', error);
      return [];
    }
  }

  async getRouteDetails(path: string): Promise<MCPRoute | null> {
    try {
      const response = await fetch(`${this.baseUrl}/api/mcp/routes?path=${encodeURIComponent(path)}`);
      if (!response.ok) throw new Error('Failed to fetch route details');
      return await response.json();
    } catch (error) {
      console.error('Error fetching route details:', error);
      return null;
    }
  }

  async getErrors(): Promise<MCPError[]> {
    try {
      const response = await fetch(`${this.baseUrl}/api/mcp/errors`);
      if (!response.ok) throw new Error('Failed to fetch errors');
      return await response.json();
    } catch (error) {
      console.error('Error fetching errors:', error);
      return [];
    }
  }

  async getCacheStatus(): Promise<MCPCacheInfo[]> {
    try {
      const response = await fetch(`${this.baseUrl}/api/mcp/cache`);
      if (!response.ok) throw new Error('Failed to fetch cache status');
      return await response.json();
    } catch (error) {
      console.error('Error fetching cache status:', error);
      return [];
    }
  }

  async getPerformanceMetrics(): Promise<MCPPerformanceMetrics | null> {
    try {
      const response = await fetch(`${this.baseUrl}/api/mcp/performance`);
      if (!response.ok) throw new Error('Failed to fetch performance metrics');
      return await response.json();
    } catch (error) {
      console.error('Error fetching performance metrics:', error);
      return null;
    }
  }

  async getServerStatus(): Promise<MCPServerStatus> {
    try {
      const response = await fetch(`${this.baseUrl}/api/mcp/status`);
      if (!response.ok) throw new Error('Failed to fetch server status');
      return await response.json();
    } catch (error) {
      console.error('Error fetching server status:', error);
      return {
        connected: false,
        version: 'unknown',
        tools: [],
      };
    }
  }
}

export const mcpClient = new MCPClient();
