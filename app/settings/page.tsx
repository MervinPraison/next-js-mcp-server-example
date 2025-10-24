import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground">
          Configure your dashboard preferences and integrations
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Dashboard Settings</CardTitle>
          <CardDescription>Customize your dashboard experience</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Auto-refresh</div>
              <div className="text-sm text-muted-foreground">Automatically refresh dashboard data</div>
            </div>
            <Badge variant="outline">Every 30s</Badge>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Theme</div>
              <div className="text-sm text-muted-foreground">Dashboard color scheme</div>
            </div>
            <Badge variant="outline">Light</Badge>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Notifications</div>
              <div className="text-sm text-muted-foreground">Alert on critical errors</div>
            </div>
            <Badge variant="default">Enabled</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AI Assistant Settings</CardTitle>
          <CardDescription>Configure AI agent behavior and preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Response Style</div>
              <div className="text-sm text-muted-foreground">How detailed should responses be</div>
            </div>
            <Badge variant="outline">Balanced</Badge>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Code Suggestions</div>
              <div className="text-sm text-muted-foreground">Include code snippets in responses</div>
            </div>
            <Badge variant="default">Enabled</Badge>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Context Window</div>
              <div className="text-sm text-muted-foreground">How much history to include</div>
            </div>
            <Badge variant="outline">Last 10 messages</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>MCP Integration</CardTitle>
          <CardDescription>Model Context Protocol configuration</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">MCP Server</div>
              <div className="text-sm text-muted-foreground">Built-in Next.js MCP server</div>
            </div>
            <Badge variant="default">Active</Badge>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Tool Access</div>
              <div className="text-sm text-muted-foreground">Available MCP tools for agents</div>
            </div>
            <Badge variant="outline">6 tools</Badge>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Security Mode</div>
              <div className="text-sm text-muted-foreground">MCP access restrictions</div>
            </div>
            <Badge variant="secondary">Development Only</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
