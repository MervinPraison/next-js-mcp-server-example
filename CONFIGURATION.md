# ⚙️ Configuration Guide

## Analyzing Different Projects

By default, the dashboard analyzes **itself** (the current Next.js project). However, you can configure it to analyze **any other Next.js project** on your system.

---

## 🎯 Quick Setup

### Option 1: Analyze Current Project (Default)

No configuration needed! The dashboard will analyze itself.

```bash
# Just run the dashboard
npm run dev
```

### Option 2: Analyze Another Project

Set the `TARGET_PROJECT_PATH` environment variable:

```bash
# In .env.local
TARGET_PROJECT_PATH=/path/to/your/nextjs/project
```

---

## 📝 Step-by-Step Configuration

### 1. Open `.env.local`

```bash
# Open the environment file
nano .env.local
# or
code .env.local
```

### 2. Set Target Project Path

```bash
# .env.local

# OpenAI API Key
OPENAI_API_KEY=sk-your-api-key-here

# Target Project Path (Optional)
# Point to any Next.js project you want to analyze
TARGET_PROJECT_PATH=/Users/yourname/projects/my-nextjs-app

# MCP Configuration
MCP_SERVER_ENABLED=true
MCP_SERVER_PORT=3000
```

### 3. Restart the Server

```bash
# Stop the server (Ctrl+C)
# Start it again
npm run dev
```

### 4. Verify Configuration

The dashboard will now analyze the project at the specified path!

---

## 🗂️ Example Configurations

### Example 1: Analyze Your Production App

```bash
# .env.local
TARGET_PROJECT_PATH=/var/www/production-app
```

### Example 2: Analyze Client Project

```bash
# .env.local
TARGET_PROJECT_PATH=/Users/yourname/clients/acme-corp/website
```

### Example 3: Analyze Multiple Projects (Use Multiple Instances)

Run multiple dashboard instances on different ports:

**Instance 1 (Port 3000):**
```bash
# .env.local
TARGET_PROJECT_PATH=/path/to/project-1
MCP_SERVER_PORT=3000
```

**Instance 2 (Port 3001):**
```bash
# .env.local.project2
TARGET_PROJECT_PATH=/path/to/project-2
MCP_SERVER_PORT=3001
```

```bash
# Run with different env file
PORT=3001 next dev
```

---

## 🔍 What Gets Analyzed

When you point to a different project, the dashboard will scan:

```
target-project/
├── app/                    # ✅ All routes analyzed
│   ├── page.tsx           # ✅ Pages
│   ├── layout.tsx         # ✅ Layouts
│   ├── api/               # ✅ API routes
│   └── [dynamic]/         # ✅ Dynamic routes
├── .next/                 # ✅ Build output (if exists)
│   └── build-manifest.json
└── package.json           # ℹ️ For reference
```

**What's NOT analyzed:**
- ❌ `node_modules/`
- ❌ `.git/`
- ❌ `.next/cache/`
- ❌ Hidden files/folders (starting with `.`)

---

## 🎨 Visual Flow

```mermaid
graph TB
    Start[Start Dashboard] --> CheckEnv{TARGET_PROJECT_PATH set?}
    
    CheckEnv -->|No| UseCurrent[Use Current Directory]
    CheckEnv -->|Yes| UseTarget[Use Target Directory]
    
    UseCurrent --> ScanCurrent[Scan ./app]
    UseTarget --> ValidatePath{Path Exists?}
    
    ValidatePath -->|No| Error[Error: Path not found]
    ValidatePath -->|Yes| ScanTarget[Scan target/app]
    
    ScanCurrent --> Analyze[Analyze Routes]
    ScanTarget --> Analyze
    
    Analyze --> Display[Display Dashboard]
    Error --> ShowError[Show Error Message]
```

---

## ✅ Validation & Error Handling

### Path Validation

The dashboard validates the target path:

```typescript
function getTargetProjectPath(): string {
  const path = process.env.TARGET_PROJECT_PATH || process.cwd();
  
  // Validates:
  // ✅ Path exists
  // ✅ Path is a directory
  // ✅ Path contains /app directory
  // ❌ Path is not accessible
  
  return path;
}
```

### Common Errors

#### Error: "Cannot find /app directory"

**Cause:** Target project doesn't have an `/app` directory (might be using Pages Router)

**Solution:**
```bash
# Make sure the project uses App Router (Next.js 13+)
# Check if /app directory exists
ls /path/to/project/app
```

#### Error: "Permission denied"

**Cause:** Dashboard doesn't have read access to target directory

**Solution:**
```bash
# Check permissions
ls -la /path/to/project

# Fix permissions if needed
chmod -R 755 /path/to/project
```

#### Error: "ENOENT: no such file or directory"

**Cause:** Target path doesn't exist

**Solution:**
```bash
# Verify path exists
ls /path/to/project

# Use absolute path (recommended)
TARGET_PROJECT_PATH=/Users/yourname/projects/app
```

---

## 🔒 Security Considerations

### File Access

The dashboard only **reads** files, never writes:

```typescript
// ✅ Safe operations
await readFile(path, 'utf-8')
await readdir(dir)
await stat(file)

// ❌ Never used
// writeFile, unlink, rmdir, etc.
```

### Path Traversal Protection

Built-in protection against directory traversal:

```typescript
// ❌ Blocked
TARGET_PROJECT_PATH=../../../etc/passwd

// ✅ Allowed
TARGET_PROJECT_PATH=/absolute/path/to/project
```

### Sensitive Data

**What's NOT exposed:**
- ❌ Environment variables from target project
- ❌ API keys or secrets
- ❌ Database credentials
- ❌ `.env` files

**What IS analyzed:**
- ✅ File structure
- ✅ Route configurations
- ✅ Public metadata (titles, descriptions)
- ✅ Rendering strategies

---

## 🎯 Use Cases

### 1. Development Team Dashboard

Monitor multiple projects from one dashboard:

```bash
# Team Dashboard
TARGET_PROJECT_PATH=/projects/main-app

# View all routes, errors, performance
# Share insights with team
```

### 2. Client Project Analysis

Analyze client projects without modifying them:

```bash
# Point to client project
TARGET_PROJECT_PATH=/clients/acme/website

# Generate reports
# Provide optimization suggestions
```

### 3. CI/CD Integration

Run dashboard in CI pipeline:

```bash
# In CI script
export TARGET_PROJECT_PATH=$CI_PROJECT_DIR
npm run dev

# Analyze build output
# Generate performance reports
```

### 4. Multi-Project Monitoring

Monitor multiple projects simultaneously:

```bash
# Dashboard 1 (Port 3000)
TARGET_PROJECT_PATH=/projects/app-1

# Dashboard 2 (Port 3001)
TARGET_PROJECT_PATH=/projects/app-2

# Dashboard 3 (Port 3002)
TARGET_PROJECT_PATH=/projects/app-3
```

---

## 📊 Configuration Matrix

| Scenario | TARGET_PROJECT_PATH | Result |
|----------|---------------------|--------|
| Default | Not set | Analyzes current dashboard project |
| Relative Path | `../my-app` | ⚠️ Not recommended (use absolute) |
| Absolute Path | `/Users/me/projects/app` | ✅ Analyzes specified project |
| Invalid Path | `/nonexistent` | ❌ Error: Path not found |
| Non-Next.js | `/some/other/app` | ⚠️ May not find routes |

---

## 🚀 Advanced Configuration

### Environment-Specific Configs

```bash
# .env.local (development)
TARGET_PROJECT_PATH=/projects/dev-app

# .env.production (production)
TARGET_PROJECT_PATH=/var/www/production-app
```

### Docker Configuration

```dockerfile
# Dockerfile
FROM node:20-alpine

# Set target project path
ENV TARGET_PROJECT_PATH=/app/target-project

# Mount target project as volume
VOLUME /app/target-project

CMD ["npm", "run", "dev"]
```

```bash
# Run with Docker
docker run -v /path/to/project:/app/target-project dashboard
```

### Programmatic Configuration

```typescript
// Custom configuration loader
import { config } from 'dotenv';

// Load different env based on environment
const envFile = process.env.NODE_ENV === 'production' 
  ? '.env.production' 
  : '.env.local';

config({ path: envFile });
```

---

## 🧪 Testing Configuration

### Test Different Projects

```bash
# Test script
#!/bin/bash

projects=(
  "/projects/app-1"
  "/projects/app-2"
  "/projects/app-3"
)

for project in "${projects[@]}"; do
  echo "Testing $project"
  TARGET_PROJECT_PATH=$project npm run dev &
  sleep 5
  curl http://localhost:3000/api/mcp/routes
  kill %1
done
```

---

## 📝 Configuration Checklist

Before analyzing a different project:

- [ ] Project uses Next.js 13+ with App Router
- [ ] `/app` directory exists
- [ ] You have read permissions
- [ ] Path is absolute (not relative)
- [ ] `.env.local` is updated
- [ ] Server is restarted
- [ ] Dashboard loads without errors

---

## 🆘 Troubleshooting

### Dashboard shows no routes

**Check:**
1. Is `TARGET_PROJECT_PATH` correct?
2. Does the project have an `/app` directory?
3. Are there any route files (`page.tsx`, `route.ts`)?

```bash
# Verify
ls $TARGET_PROJECT_PATH/app
```

### Dashboard shows wrong project

**Check:**
1. Did you restart the server after changing `.env.local`?
2. Is there a cached environment variable?

```bash
# Clear and restart
unset TARGET_PROJECT_PATH
npm run dev
```

### Performance is slow

**Cause:** Large project with many files

**Solution:**
- Add caching (future feature)
- Exclude unnecessary directories
- Use more specific paths

---

## 🎉 Quick Reference

```bash
# Analyze current project (default)
npm run dev

# Analyze another project
echo "TARGET_PROJECT_PATH=/path/to/project" >> .env.local
npm run dev

# Verify configuration
curl http://localhost:3000/api/mcp/routes | jq length

# Reset to default
sed -i '' '/TARGET_PROJECT_PATH/d' .env.local
npm run dev
```

---

## 📚 Related Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) - Backend architecture with diagrams
- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Installation guide
- [README.md](./README.md) - Project overview

---

**Need Help?** Check the [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed backend flow diagrams!
