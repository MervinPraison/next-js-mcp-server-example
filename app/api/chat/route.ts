import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';
import { mcpTools } from '@/lib/mcp-tools';

// Real AI assistant powered by OpenAI with MCP tools integration
export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY) {
      return new Response(
        JSON.stringify({
          error: 'OpenAI API key not configured. Please add OPENAI_API_KEY to your .env.local file.',
          instructions: 'Get your API key from https://platform.openai.com/api-keys',
        }),
        { 
          status: 500,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    // System prompt that gives the AI context about its role and available tools
    const systemPrompt = `You are an expert Next.js developer assistant with access to the application's internals via MCP (Model Context Protocol).

Your capabilities:
- Analyze routes, components, and application structure using MCP tools
- Identify performance bottlenecks and suggest optimizations
- Debug errors and provide actionable fixes
- Recommend caching strategies for better performance
- Explain Next.js 16 features and best practices

Available MCP tools:
- get_routes: List all application routes with metadata
- get_errors: Fetch error logs with severity levels
- get_cache_status: Check caching configuration and performance
- get_performance_metrics: Analyze performance data and Core Web Vitals
- analyze_route: Perform detailed analysis of a specific route
- suggest_optimization: Get comprehensive optimization suggestions

When responding:
- Be concise and actionable
- Use the MCP tools to provide accurate, real-time data
- Provide code snippets when relevant
- Explain the "why" behind suggestions
- Reference Next.js 16 documentation and best practices
- Prioritize performance and user experience

Current context: Next.js 16 application with App Router, React Server Components, and MCP integration.`;

    // Create the AI response with streaming and MCP tools
    const result = await streamText({
      model: openai('gpt-4o-mini'), // Using gpt-4o-mini for cost efficiency
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
      tools: mcpTools,
      maxSteps: 5, // Allow multiple tool calls
    });

    // Return streaming response
    return result.toDataStreamResponse();

  } catch (error) {
    console.error('Chat API error:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Failed to process chat message',
        details: error instanceof Error ? error.message : 'Unknown error',
      }),
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
