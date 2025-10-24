# 🏗️ Backend Architecture Documentation

## Overview

This AI-Powered Developer Dashboard uses a **file-based introspection system** to analyze Next.js applications and provide real-time insights through an AI assistant powered by OpenAI and MCP (Model Context Protocol).

---

## 📊 High-Level Architecture

```mermaid
graph TB
    subgraph "Frontend (React/Next.js)"
        UI[Dashboard UI]
        Chat[AI Chat Component]
    end
    
    subgraph "API Layer"
        Routes[/api/mcp/routes]
        Errors[/api/mcp/errors]
        Cache[/api/mcp/cache]
        Perf[/api/mcp/performance]
        Status[/api/mcp/status]
        ChatAPI[/api/chat]
    end
    
    subgraph "Data Collection Layer"
        RealData[Real Data Module]
        FileScanner[File Scanner]
        ContentAnalyzer[Content Analyzer]
    end
    
    subgraph "AI Layer"
        MCPTools[MCP Tools]
        OpenAI[OpenAI GPT-4o-mini]
    end
    
    subgraph "Target Project"
        AppDir[/app directory]
        RouteFiles[Route Files]
        BuildOutput[.next/build output]
    end
    
    UI --> Routes
    UI --> Errors
    UI --> Cache
    UI --> Perf
    Chat --> ChatAPI
    
    Routes --> RealData
    Errors --> RealData
    Cache --> RealData
    Perf --> RealData
    
    ChatAPI --> MCPTools
    MCPTools --> RealData
    MCPTools --> OpenAI
    
    RealData --> FileScanner
    RealData --> ContentAnalyzer
    
    FileScanner --> AppDir
    ContentAnalyzer --> RouteFiles
    ContentAnalyzer --> BuildOutput
```

---

## 🔄 Data Flow

### 1. Route Discovery Flow

```mermaid
sequenceDiagram
    participant UI as Dashboard UI
    participant API as /api/mcp/routes
    participant RD as Real Data Module
    participant FS as File Scanner
    participant CA as Content Analyzer
    participant Disk as File System
    
    UI->>API: GET /api/mcp/routes
    API->>RD: getRealRoutes()
    RD->>FS: scanDirectory('/app')
    FS->>Disk: readdir() recursively
    Disk-->>FS: List of files
    FS-->>RD: All .tsx/.ts files
    
    loop For each route file
        RD->>CA: analyzeRouteFile(path)
        CA->>Disk: readFile(path)
        Disk-->>CA: File content
        CA->>CA: Parse rendering strategy
        CA->>CA: Extract metadata
        CA->>CA: Detect cache config
        CA-->>RD: Route analysis
    end
    
    RD->>RD: Convert paths to routes
    RD->>RD: Sort and deduplicate
    RD-->>API: Array of MCPRoute[]
    API-->>UI: JSON response
```

### 2. AI Chat Flow with MCP Tools

```mermaid
sequenceDiagram
    participant User as User
    participant Chat as Chat UI
    participant API as /api/chat
    participant AI as OpenAI GPT-4o-mini
    participant Tools as MCP Tools
    participant Data as Real Data Module
    participant FS as File System
    
    User->>Chat: "What routes are in my app?"
    Chat->>API: POST /api/chat
    API->>AI: streamText(messages, tools)
    
    AI->>AI: Analyze query
    AI->>Tools: Call get_routes tool
    Tools->>Data: getRealRoutes()
    Data->>FS: Scan /app directory
    FS-->>Data: Route data
    Data-->>Tools: Routes array
    Tools-->>AI: Tool result
    
    AI->>AI: Generate response
    AI-->>API: Streaming response
    API-->>Chat: Server-Sent Events
    Chat-->>User: Formatted markdown
```

---

## 🗂️ File Structure & Responsibilities

```mermaid
graph LR
    subgraph "Configuration"
        ENV[.env.local]
        Config[next.config.ts]
    end
    
    subgraph "Data Layer"
        RealData[lib/real-data.ts]
        MCPClient[lib/mcp-client.ts]
        MCPTools[lib/mcp-tools.ts]
        Utils[lib/utils.ts]
    end
    
    subgraph "API Routes"
        RoutesAPI[api/mcp/routes]
        ErrorsAPI[api/mcp/errors]
        CacheAPI[api/mcp/cache]
        PerfAPI[api/mcp/performance]
        StatusAPI[api/mcp/status]
        ChatAPI[api/chat]
    end
    
    subgraph "UI Components"
        Dashboard[Dashboard Page]
        RouteInspector[RouteInspector]
        ErrorMonitor[ErrorMonitor]
        CacheAnalyzer[CacheAnalyzer]
        PerfMetrics[PerformanceMetrics]
        AIChat[AIChat]
    end
    
    ENV --> RealData
    Config --> RoutesAPI
    
    RealData --> RoutesAPI
    RealData --> ErrorsAPI
    RealData --> CacheAPI
    RealData --> PerfAPI
    RealData --> MCPTools
    
    MCPTools --> ChatAPI
    
    RoutesAPI --> Dashboard
    ErrorsAPI --> Dashboard
    CacheAPI --> Dashboard
    PerfAPI --> Dashboard
    ChatAPI --> AIChat
    
    Dashboard --> RouteInspector
    Dashboard --> ErrorMonitor
    Dashboard --> CacheAnalyzer
    Dashboard --> PerfMetrics
    Dashboard --> AIChat
```

---

## 🔍 Core Components Deep Dive

### 1. Real Data Module (`lib/real-data.ts`)

**Purpose:** Scans and analyzes the target Next.js project

**Key Functions:**

```typescript
// Get target project path (configurable via env)
function getTargetProjectPath(): string

// Recursively scan directory for files
async function scanDirectory(dir: string): Promise<string[]>

// Analyze file content for rendering strategy
async function analyzeRouteFile(filePath: string): Promise<Analysis>

// Main exports
export async function getRealRoutes(): Promise<MCPRoute[]>
export async function getRealErrors(): Promise<MCPError[]>
export async function getRealCacheInfo(): Promise<MCPCacheInfo[]>
export async function getRealPerformanceMetrics(): Promise<MCPPerformanceMetrics>
```

**How It Works:**

```mermaid
flowchart TD
    Start[Start: getRealRoutes] --> GetPath[Get Target Project Path]
    GetPath --> ScanDir[Scan /app Directory]
    ScanDir --> FilterFiles{Filter Route Files}
    
    FilterFiles -->|page.tsx| PageFile[Page File]
    FilterFiles -->|route.ts| APIFile[API Route]
    FilterFiles -->|layout.tsx| LayoutFile[Layout File]
    FilterFiles -->|Other| Skip[Skip]
    
    PageFile --> Analyze[Analyze File Content]
    APIFile --> Analyze
    LayoutFile --> Analyze
    
    Analyze --> CheckClient{Has 'use client'?}
    CheckClient -->|Yes| SetClient[Strategy: Client]
    CheckClient -->|No| CheckStatic{Has generateStaticParams?}
    
    CheckStatic -->|Yes| SetSSG[Strategy: SSG]
    CheckStatic -->|No| CheckISR{Has revalidate?}
    
    CheckISR -->|Yes| SetISR[Strategy: ISR]
    CheckISR -->|No| CheckDynamic{Has dynamic='force-dynamic'?}
    
    CheckDynamic -->|Yes| SetSSR[Strategy: SSR]
    CheckDynamic -->|No| DefaultSSG[Default: SSG]
    
    SetClient --> ExtractMeta[Extract Metadata]
    SetSSG --> ExtractMeta
    SetISR --> ExtractMeta
    SetSSR --> ExtractMeta
    DefaultSSG --> ExtractMeta
    
    ExtractMeta --> ConvertPath[Convert File Path to Route]
    ConvertPath --> AddRoute[Add to Routes Array]
    AddRoute --> MoreFiles{More Files?}
    
    MoreFiles -->|Yes| FilterFiles
    MoreFiles -->|No| SortRoutes[Sort Routes]
    SortRoutes --> Return[Return Routes Array]
```

---

### 2. MCP Tools (`lib/mcp-tools.ts`)

**Purpose:** Expose application data to AI through MCP protocol

**Available Tools:**

```mermaid
graph TB
    subgraph "MCP Tools (6 Total)"
        T1[get_routes]
        T2[get_errors]
        T3[get_cache_status]
        T4[get_performance_metrics]
        T5[analyze_route]
        T6[suggest_optimization]
    end
    
    subgraph "Data Sources"
        Routes[Real Routes]
        Errors[Real Errors]
        Cache[Real Cache Info]
        Perf[Real Performance]
    end
    
    T1 --> Routes
    T2 --> Errors
    T3 --> Cache
    T4 --> Perf
    T5 --> Routes
    T5 --> Cache
    T6 --> Routes
    T6 --> Errors
    T6 --> Cache
    T6 --> Perf
```

**Tool Execution Flow:**

```mermaid
sequenceDiagram
    participant AI as OpenAI
    participant Tool as MCP Tool
    participant Data as Real Data
    participant FS as File System
    
    AI->>Tool: execute({parameters})
    Tool->>Data: getRealRoutes()
    Data->>FS: Scan files
    FS-->>Data: File list
    Data->>Data: Analyze each file
    Data-->>Tool: Processed data
    Tool->>Tool: Apply filters
    Tool->>Tool: Generate summary
    Tool-->>AI: {data, summary}
```

---

### 3. API Routes

**Purpose:** Expose data to frontend via REST endpoints

```mermaid
graph LR
    subgraph "API Endpoints"
        R[GET /api/mcp/routes]
        E[GET /api/mcp/errors]
        C[GET /api/mcp/cache]
        P[GET /api/mcp/performance]
        S[GET /api/mcp/status]
        Chat[POST /api/chat]
    end
    
    subgraph "Response Format"
        JSON[JSON Response]
        Stream[SSE Stream]
    end
    
    R --> JSON
    E --> JSON
    C --> JSON
    P --> JSON
    S --> JSON
    Chat --> Stream
```

---

## 🎯 Configuration System

### Environment Variables

```mermaid
graph TB
    ENV[.env.local] --> API[OPENAI_API_KEY]
    ENV --> Path[TARGET_PROJECT_PATH]
    ENV --> MCP[MCP_SERVER_ENABLED]
    
    API --> ChatAPI[/api/chat]
    Path --> RealData[Real Data Module]
    MCP --> Config[next.config.ts]
    
    ChatAPI --> OpenAI[OpenAI API]
    RealData --> Scanner[File Scanner]
    Config --> Server[Next.js Server]
```

**Configuration Flow:**

1. **User sets environment variables** in `.env.local`
2. **Next.js loads config** at startup
3. **Real Data Module reads** `TARGET_PROJECT_PATH`
4. **File Scanner uses** configured path
5. **Dashboard displays** data from target project

---

## 📈 Performance Considerations

### Caching Strategy

```mermaid
graph LR
    Request[API Request] --> Check{Cached?}
    Check -->|Yes| Return[Return Cache]
    Check -->|No| Scan[Scan Files]
    Scan --> Process[Process Data]
    Process --> Cache[Cache Result]
    Cache --> Return
```

**Current Implementation:**
- No caching (real-time scan on each request)
- **Future:** Add Redis/in-memory cache with TTL

### File Scanning Optimization

```mermaid
flowchart TD
    Start[Start Scan] --> ReadDir[Read Directory]
    ReadDir --> Filter{Filter Files}
    
    Filter -->|Skip| Skip1[node_modules]
    Filter -->|Skip| Skip2[.next]
    Filter -->|Skip| Skip3[.git]
    Filter -->|Process| RouteFiles[Route Files]
    
    RouteFiles --> Parallel[Process in Parallel]
    Parallel --> Combine[Combine Results]
    Combine --> Return[Return Data]
```

---

## 🔐 Security Considerations

### Data Access Control

```mermaid
graph TB
    Request[Incoming Request] --> Auth{Authenticated?}
    Auth -->|No| Reject[403 Forbidden]
    Auth -->|Yes| ValidPath{Valid Path?}
    
    ValidPath -->|No| Error[400 Bad Request]
    ValidPath -->|Yes| CheckEnv{TARGET_PROJECT_PATH set?}
    
    CheckEnv -->|No| UseCurrent[Use Current Dir]
    CheckEnv -->|Yes| ValidateTarget{Path Exists?}
    
    ValidateTarget -->|No| Error
    ValidateTarget -->|Yes| UseTarget[Use Target Dir]
    
    UseCurrent --> ScanFiles[Scan Files]
    UseTarget --> ScanFiles
    ScanFiles --> Return[Return Data]
```

**Security Measures:**
- ✅ Environment variables for sensitive data
- ✅ Path validation to prevent directory traversal
- ✅ API key stored server-side only
- ⚠️ **TODO:** Add authentication for production
- ⚠️ **TODO:** Rate limiting for API endpoints

---

## 🚀 Deployment Architecture

### Development

```mermaid
graph LR
    Dev[Developer] --> Local[Local Server]
    Local --> SelfAnalysis[Analyze Self]
    SelfAnalysis --> Display[Display Dashboard]
```

### Production (Monitoring External Project)

```mermaid
graph TB
    Dashboard[Dashboard App] --> Config[TARGET_PROJECT_PATH]
    Config --> External[External Next.js App]
    External --> Scan[File Scanner]
    Scan --> Data[Collect Data]
    Data --> AI[AI Analysis]
    AI --> Insights[Display Insights]
```

---

## 📊 Data Models

### MCPRoute

```typescript
interface MCPRoute {
  path: string;              // Route path (e.g., "/api/chat")
  type: 'static' | 'dynamic' | 'api';
  cacheStatus: 'cached' | 'dynamic' | 'error';
  renderStrategy: 'SSR' | 'SSG' | 'ISR' | 'Client';
  lastBuildTime: string;     // ISO timestamp
  metadata?: {
    title?: string;
    description?: string;
  };
}
```

### Data Flow for Route

```mermaid
flowchart LR
    File[page.tsx] --> Read[Read File]
    Read --> Parse[Parse Content]
    Parse --> Detect[Detect Strategy]
    Detect --> Extract[Extract Metadata]
    Extract --> Convert[Convert to MCPRoute]
    Convert --> Store[Store in Array]
```

---

## 🔄 Real-Time Updates

### Future: WebSocket Architecture

```mermaid
sequenceDiagram
    participant Client as Dashboard UI
    participant WS as WebSocket Server
    participant Watcher as File Watcher
    participant FS as File System
    
    Client->>WS: Connect
    WS->>Watcher: Start watching
    Watcher->>FS: Watch /app directory
    
    loop File Changes
        FS->>Watcher: File modified
        Watcher->>Watcher: Analyze changes
        Watcher->>WS: Send update
        WS->>Client: Push new data
        Client->>Client: Update UI
    end
```

---

## 🎯 Extension Points

### Adding New Data Sources

```mermaid
graph TB
    NewSource[New Data Source] --> Interface[Implement Interface]
    Interface --> Export[Export Function]
    Export --> API[Create API Route]
    API --> Tool[Create MCP Tool]
    Tool --> UI[Update UI Component]
```

**Example: Adding Git Analysis**

1. Create `getRealGitInfo()` in `real-data.ts`
2. Add `/api/mcp/git` route
3. Create `get_git_info` MCP tool
4. Add `GitAnalyzer` component
5. Update dashboard page

---

## 📚 Summary

### Key Architectural Decisions

1. **File-Based Analysis** - No runtime hooks, pure file scanning
2. **Configurable Target** - Can analyze any Next.js project
3. **MCP Integration** - AI has structured access to data
4. **Real-Time Streaming** - AI responses stream to UI
5. **Modular Design** - Easy to extend with new data sources

### Technology Stack

```mermaid
graph TB
    subgraph "Frontend"
        React[React 19]
        Next[Next.js 16]
        Tailwind[Tailwind CSS]
    end
    
    subgraph "Backend"
        API[Next.js API Routes]
        FS[Node.js fs/promises]
        MCP[MCP Protocol]
    end
    
    subgraph "AI"
        OpenAI[OpenAI GPT-4o-mini]
        SDK[Vercel AI SDK]
    end
    
    React --> Next
    Next --> API
    API --> FS
    API --> MCP
    MCP --> OpenAI
    OpenAI --> SDK
```

---

## 🔗 Related Documentation

- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Installation and configuration
- [REAL_DATA_SUMMARY.md](./REAL_DATA_SUMMARY.md) - Real data implementation details
- [README.md](./README.md) - Project overview and features

---

**Last Updated:** 2025-10-24
