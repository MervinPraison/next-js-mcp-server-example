import { tool } from 'ai';
import { z } from 'zod';
import { getRealRoutes, getRealErrors, getRealCacheInfo, getRealPerformanceMetrics } from './real-data';

// MCP Tools for AI Agent
// These tools allow the AI to introspect the Next.js application

export const mcpTools = {
  get_routes: tool({
    description: 'List all application routes with metadata including cache status, rendering strategy, and type',
    parameters: z.object({
      path: z.string().optional().describe('Specific route path to query'),
    }),
    execute: async ({ path }) => {
      const routes = await getRealRoutes();
      
      if (path) {
        const route = routes.find(r => r.path === path);
        if (!route) {
          return { error: 'Route not found', path };
        }
        return { route };
      }
      
      return { 
        routes,
        summary: {
          total: routes.length,
          static: routes.filter(r => r.type === 'static').length,
          dynamic: routes.filter(r => r.type === 'dynamic').length,
          api: routes.filter(r => r.type === 'api').length,
          cached: routes.filter(r => r.cacheStatus === 'cached').length,
        }
      };
    },
  }),

  get_errors: tool({
    description: 'Fetch error logs from the application with severity levels, stack traces, and frequency',
    parameters: z.object({
      severity: z.enum(['low', 'medium', 'high', 'critical']).optional().describe('Filter by severity level'),
    }),
    execute: async ({ severity }) => {
      let errors = await getRealErrors();
      
      if (severity) {
        errors = errors.filter(e => e.severity === severity);
      }
      
      return {
        errors,
        summary: {
          total: errors.length,
          critical: errors.filter(e => e.severity === 'critical').length,
          high: errors.filter(e => e.severity === 'high').length,
          medium: errors.filter(e => e.severity === 'medium').length,
          low: errors.filter(e => e.severity === 'low').length,
        }
      };
    },
  }),

  get_cache_status: tool({
    description: 'Get caching information for routes including hit/miss ratios and revalidation times',
    parameters: z.object({}),
    execute: async () => {
      const cacheInfo = await getRealCacheInfo();
      
      return {
        cacheInfo,
        summary: {
          totalRoutes: cacheInfo.length,
          cachedRoutes: cacheInfo.filter(c => c.isCached).length,
          averageHitRatio: cacheInfo.reduce((acc, c) => acc + (c.hitRatio || 0), 0) / cacheInfo.length,
        }
      };
    },
  }),

  get_performance_metrics: tool({
    description: 'Analyze performance data including build times, Core Web Vitals, and route response times',
    parameters: z.object({}),
    execute: async () => {
      const metrics = await getRealPerformanceMetrics();
      
      return {
        metrics,
        analysis: {
          buildTimeStatus: metrics.buildTime < 15 ? 'good' : metrics.buildTime < 30 ? 'moderate' : 'slow',
          lcpStatus: metrics.coreWebVitals.lcp <= 2.5 ? 'good' : metrics.coreWebVitals.lcp <= 4 ? 'needs improvement' : 'poor',
          clsStatus: metrics.coreWebVitals.cls <= 0.1 ? 'good' : metrics.coreWebVitals.cls <= 0.25 ? 'needs improvement' : 'poor',
          slowestRoute: Object.entries(metrics.routeResponseTimes).reduce((a, b) => a[1] > b[1] ? a : b)[0],
        }
      };
    },
  }),

  analyze_route: tool({
    description: 'Perform detailed AI analysis of a specific route including recommendations',
    parameters: z.object({
      path: z.string().describe('Route path to analyze'),
    }),
    execute: async ({ path }) => {
      const routes = await getRealRoutes();
      const route = routes.find(r => r.path === path);
      
      if (!route) {
        return { error: 'Route not found', path };
      }

      const cacheInfo = await getRealCacheInfo();
      const routeCache = cacheInfo.find(c => c.route === path);
      
      const analysis = {
        route,
        cacheInfo: routeCache,
        recommendations: [] as string[],
      };

      // Generate recommendations
      if (route.cacheStatus === 'dynamic' && route.type !== 'api') {
        analysis.recommendations.push('Consider implementing ISR (Incremental Static Regeneration) for better performance');
      }
      
      if (routeCache && routeCache.hitRatio && routeCache.hitRatio < 0.7) {
        analysis.recommendations.push('Cache hit ratio is low. Review caching strategy and revalidation times');
      }

      if (route.renderStrategy === 'SSR' && route.type === 'static') {
        analysis.recommendations.push('This static route uses SSR. Consider switching to SSG for better performance');
      }

      return analysis;
    },
  }),

  suggest_optimization: tool({
    description: 'Get AI-powered optimization suggestions for the application',
    parameters: z.object({
      context: z.string().optional().describe('Specific context or area to optimize'),
    }),
    execute: async ({ context }) => {
      const routes = await getRealRoutes();
      const errors = await getRealErrors();
      const cacheInfo = await getRealCacheInfo();
      const metrics = await getRealPerformanceMetrics();

      const suggestions = [];

      // Route optimizations
      const dynamicRoutes = routes.filter(r => r.cacheStatus === 'dynamic' && r.type !== 'api');
      if (dynamicRoutes.length > 0) {
        suggestions.push({
          category: 'Caching',
          priority: 'high',
          suggestion: `${dynamicRoutes.length} routes are not cached. Implement caching for: ${dynamicRoutes.map(r => r.path).join(', ')}`,
        });
      }

      // Error handling
      const criticalErrors = errors.filter(e => e.severity === 'critical' || e.severity === 'high');
      if (criticalErrors.length > 0) {
        suggestions.push({
          category: 'Error Handling',
          priority: 'critical',
          suggestion: `${criticalErrors.length} critical/high severity errors detected. Address these immediately.`,
        });
      }

      // Performance
      if (metrics.coreWebVitals.lcp > 2.5) {
        suggestions.push({
          category: 'Performance',
          priority: 'medium',
          suggestion: 'LCP (Largest Contentful Paint) is above 2.5s. Optimize images and reduce render-blocking resources.',
        });
      }

      // Cache optimization
      const lowHitRatioRoutes = cacheInfo.filter(c => c.isCached && c.hitRatio && c.hitRatio < 0.8);
      if (lowHitRatioRoutes.length > 0) {
        suggestions.push({
          category: 'Caching',
          priority: 'medium',
          suggestion: `${lowHitRatioRoutes.length} cached routes have low hit ratios. Review revalidation strategies.`,
        });
      }

      return {
        suggestions,
        context: context || 'general',
        totalSuggestions: suggestions.length,
      };
    },
  }),
};
