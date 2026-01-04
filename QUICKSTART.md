# Quickstart Guide

Build and test your first METAOS agent in under 10 minutes.

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 15+ with pgvector extension
- Git

## 1. Clone & Setup

```bash
# Clone the repository
git clone https://github.com/metaoslabs/metaos-labs-site
cd metaos-labs-site

# Install dependencies
npm install
cd backend && pnpm install
```

## 2. Configure Backend

Create `backend/.env`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/metaos"
JWT_SECRET="your-secret-key-change-in-production"
DEEPSEEK_API_KEY="sk-your-deepseek-api-key"
HUGGINGFACE_API_KEY="hf_your-huggingface-api-key"
```

## 3. Initialize Database

```bash
cd backend
pnpm prisma:generate
pnpm prisma:migrate dev
```

This creates the database schema with tables for users, agents, approvals, and audit logs.

## 4. Start the Backend

```bash
cd backend
pnpm start:dev
```

Backend starts on `http://localhost:3001/v1`

## 5. Create a User Account

```bash
curl -X POST http://localhost:3001/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "developer@example.com",
    "password": "your-password",
    "name": "Developer"
  }'
```

Response includes your JWT token:
```json
{
  "user": {
    "id": "user-id-123",
    "email": "developer@example.com",
    "name": "Developer"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Save this token!** You'll need it for all API calls.

## 6. Install the CLI

```bash
cd cli
npm link
```

Verify installation:
```bash
metaos --version
```

## 7. Configure CLI

Create a new project directory:

```bash
mkdir my-agent && cd my-agent
metaos init
```

Edit `metaos.json` to use the correct backend URL:

```json
{
  "backendUrl": "http://localhost:3001",
  "agents": []
}
```

## 8. Publish Your First Agent

Create an agent manifest `travel-agent.json`:

```json
{
  "id": "com.example.travel",
  "name": "Travel Planner",
  "version": "1.0.0",
  "description": "Helps plan trips and manage travel information",
  "capabilities": [
    "storage.write",
    "storage.read",
    "web.search"
  ]
}
```

Publish to the backend:

```bash
curl -X POST http://localhost:3001/v1/agents \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d @travel-agent.json
```

## 9. Install Your Agent

```bash
# Install the agent for your user account
curl -X POST http://localhost:3001/v1/agents/com.example.travel/install \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Grant the storage.write capability
curl -X POST http://localhost:3001/v1/agents/com.example.travel/capabilities/storage.write/grant \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 10. Call a Tool (Via CLI)

Now use the CLI to execute agent actions:

```bash
metaos agent run travel --intent notes.write "Trip to Paris - visit Eiffel Tower"
```

**Note:** The CLI currently needs authentication updates. For now, test directly via API:

```bash
curl -X POST http://localhost:3001/v1/tools/call \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "agent_id": "com.example.travel",
    "capability": "storage.write",
    "tool": "storage.write",
    "args": {
      "path": "notes/paris-trip.txt",
      "content": "Trip to Paris - visit Eiffel Tower"
    }
  }'
```

## Understanding the Tool Gateway

When you call a tool, here's the **zero-trust flow**:

1. **Agent Installation Check** - Is the agent installed for this user?
2. **Capability Grant Check** - Has the user granted this capability?
3. **Policy Evaluation** - Does the policy engine allow/deny/require approval?
   - `ALLOW` - Read-only operations (calendar.read, messages.read)
   - `REQUIRE_APPROVAL` - Write operations (messages.send, files.write)
   - `DENY` - Dangerous patterns (rm -rf, DROP TABLE)
4. **Audit Logging** - Every action is logged with success/failure

## Tool Gateway Responses

### Success (Immediate Execution)
```json
{
  "success": true,
  "data": {
    "ok": true,
    "path": "metaos://notes/paris-trip.txt",
    "bytes": 43
  }
}
```

### Approval Required
```json
{
  "success": false,
  "approval_id": "approval-abc-123",
  "message": "This action requires your approval"
}
```

### Denied
```json
{
  "success": false,
  "error": "Policy denied: Dangerous operation detected"
}
```

## Next Steps

### 🎨 Frontend Development

Start the Next.js frontend:

```bash
npm run dev  # Runs on http://localhost:3000
```

Visit:
- `/marketplace` - Browse and install agents
- `/dashboard` - Developer dashboard
- `/kernel` - AI kernel interface

### 📚 Explore APIs

- [API Reference](/resources/developers/api) - All available tools
- [Agent Examples](/resources/developers/examples) - Travel planner, meeting scheduler
- [Manifest Spec](/resources/developers/manifest) - Complete manifest reference

### 🧪 Run Tests

```bash
cd backend
pnpm test          # Run all tests
pnpm test:watch    # Watch mode
pnpm test:cov      # Coverage report
```

Currently: 37 tests passing, 65%+ coverage on core services.

### 🚀 Deploy to Production

1. **Backend**: Deploy to Render, Railway, or Fly.io
2. **Frontend**: Deploy to Vercel or Netlify
3. **Database**: Use managed PostgreSQL (Neon, Supabase, AWS RDS)

Update environment variables:
- `NEXT_PUBLIC_API_URL` - Point to production backend
- `DATABASE_URL` - Production database
- `CORS_ORIGIN` - Your frontend domain

## Current Capabilities

### ✅ Working Now
- User authentication (signup/login/JWT)
- Agent publishing and installation
- Capability grant/revoke system
- Policy evaluation engine
- Audit logging
- Tool Gateway with zero-trust architecture
- Agent Marketplace UI
- Real vector embeddings (HuggingFace)
- PWA support (offline caching)

### 🚧 Coming Soon
- More tools (web.search, calendar.create, email.send)
- Approval management UI
- Agent analytics dashboard
- Voice interface
- Mobile native app

## Troubleshooting

**Backend won't start?**
- Check DATABASE_URL is correct
- Run `pnpm prisma:generate`
- Check port 3001 isn't in use

**Authentication errors?**
- Verify JWT token is included in Authorization header
- Token format: `Bearer eyJhbGciOiJIUzI1NiI...`

**Agent not found?**
- Make sure agent is published first
- Install the agent before calling tools
- Grant capabilities before use

## Architecture Overview

```
┌─────────────┐      ┌──────────────┐      ┌─────────────┐
│   Frontend  │─────▶│   Backend    │─────▶│  Database   │
│  Next.js    │      │   NestJS     │      │ PostgreSQL  │
│  Port 3000  │      │   Port 3001  │      │  +pgvector  │
└─────────────┘      └──────────────┘      └─────────────┘
       │                     │
       │                     │
       ▼                     ▼
┌─────────────┐      ┌──────────────┐
│     CLI     │      │   External   │
│  metaos     │      │  APIs (AI)   │
│  Node.js    │      │  DeepSeek    │
└─────────────┘      │  HuggingFace │
                     └──────────────┘
```

## Get Help

- **Docs**: [/resources/developers](/resources/developers)
- **GitHub**: [Issues](https://github.com/metaoslabs/metaos-labs-site/issues)
- **Email**: support@metaoslabs.com

---

**Built with ❤️ by METAOS LABS**  
Building the AI-first operating system for the next era of computing.
