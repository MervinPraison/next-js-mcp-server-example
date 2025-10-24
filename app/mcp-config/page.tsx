import { mcpClient } from '@/lib/mcp-client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle } from 'lucide-react';

export default async function MCPConfigPage() {
  const status = await mcpClient.getServerStatus();

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">MCP Configuration</h2>
        <p className="text-muted-foreground">
          Model Context Protocol server status and configuration
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Server Status</CardTitle>
          <CardDescription>Current MCP server connection and version</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {status.connected ? (
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              ) : (
                <XCircle className="w-5 h-5 text-red-500" />
              )}
              <span className="font-medium">Connection Status</span>
            </div>
            <Badge variant={status.connected ? 'default' : 'destructive'}>
              {status.connected ? 'Connected' : 'Disconnected'}
            </Badge>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="font-medium">Server Version</span>
            <span className="text-muted-foreground">{status.version}</span>
          </div>

          {status.lastPing && (
            <div className="flex items-center justify-between">
              <span className="font-medium">Last Ping</span>
              <span className="text-muted-foreground">{new Date(status.lastPing).toLocaleString()}</span>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Available MCP Tools</CardTitle>
          <CardDescription>Tools exposed by the MCP server for AI agents</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {status.tools.map((tool, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-mono text-sm font-medium">{tool.name}</h4>
                  <Badge variant="outline">Tool</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{tool.description}</p>
                {Object.keys(tool.parameters).length > 0 && (
                  <div className="text-xs">
                    <div className="font-medium mb-1">Parameters:</div>
                    <pre className="bg-muted p-2 rounded overflow-x-auto">
                      {JSON.stringify(tool.parameters, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Configuration Guide</CardTitle>
          <CardDescription>How to set up MCP for your AI coding assistant</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium mb-2">1. Enable MCP in next.config.ts</h4>
            <pre className="bg-muted p-4 rounded text-xs overflow-x-auto">
{`const nextConfig: NextConfig = {
  experimental: {
    mcpServer: true,
  },
};`}
            </pre>
          </div>

          <div>
            <h4 className="font-medium mb-2">2. Configure MCP Client</h4>
            <pre className="bg-muted p-4 rounded text-xs overflow-x-auto">
{`{
  "mcpServers": {
    "next-devtools": {
      "command": "npx",
      "args": ["-y", "next-devtools-mcp@latest"]
    }
  }
}`}
            </pre>
          </div>

          <div>
            <h4 className="font-medium mb-2">3. Example Agent Prompts</h4>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>List all routes in my Next.js app</li>
              <li>Show me routes that aren&apos;t using caching</li>
              <li>Analyze performance of /api/users route</li>
              <li>What errors have occurred in the last hour?</li>
              <li>Suggest optimizations for my application</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
