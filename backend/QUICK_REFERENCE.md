# 🎯 METAOS Backend - Quick Reference Card

## 📡 API Endpoints

### Auth
```
POST /v1/auth/signup      # Create account
POST /v1/auth/login       # Get JWT token
GET  /v1/auth/me          # Current user
POST /v1/auth/logout      # Logout
```

### Chat (NEW - AI Powered)
```
POST   /v1/chat                      # Send message to AI
GET    /v1/chat/history/:sessionId   # Get conversation history
DELETE /v1/chat/history/:sessionId   # Clear chat history
```

### System Control (NEW)
```
POST /v1/system/command              # Execute system command
GET  /v1/system/status               # Get system status
```

### Agents
```
POST /v1/agents                                    # Publish agent
GET  /v1/agents                                    # List all
GET  /v1/agents/:id                                # Get details
POST /v1/agents/:id/install                        # Install for user
POST /v1/agents/:id/capabilities/:cap/grant        # Grant capability
POST /v1/agents/:id/capabilities/:cap/revoke       # Revoke capability
```

### Tools (THE CORE)
```
POST /v1/tools/call                                # Execute tool
POST /v1/tools/execute-approved/:approvalId        # Run approved action
```

### Approvals
```
GET  /v1/approvals/pending        # List pending
GET  /v1/approvals/:id            # Get details
POST /v1/approvals/:id/approve    # Approve
POST /v1/approvals/:id/deny       # Deny
```

---

## 🔐 Authentication

**Get Token:**
```bash
curl -X POST http://localhost:3001/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"pass123"}'
```

**Use Token:**
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3001/v1/auth/me
```

---

## 🤖 Agent Manifest

```json
{
  "id": "com.yourcompany.agent-name",
  "name": "Human Readable Name",
  "version": "0.1.0",
  "capabilities": [
    "calendar.read",
    "calendar.write",
    "messages.send"
  ]
}
```

---

## ⚙️ Tool Call Request

```json
{
  "agent_id": "com.example.agent",
  "capability": "calendar.write",
  "tool": "calendar.createEvent",
  "args": {
    "title": "Meeting",
    "start": "2026-01-05T10:00:00Z"
  }
}
```

---

## 📊 Database Models

```typescript
users              // User accounts
agents             // Agent registry
agent_installs     // User installed agents
capability_grants  // User granted capabilities
approvals          // Pending approvals
audit_logs         // Action history
```

---

## 🚀 Quick Commands

```bash
# Development
pnpm install              # Install deps
pnpm start:dev            # Start dev server
pnpm prisma:studio        # Open DB GUI

# Database
pnpm prisma:generate      # Generate client
pnpm prisma:migrate       # Run migrations
pnpm prisma:studio        # DB admin UI

# Production
pnpm build                # Build for prod
pnpm start:prod           # Run production
docker-compose up -d      # Docker deploy

# Testing
pnpm test                 # Run tests
pnpm lint                 # Lint code
pnpm format               # Format code
```

---

## 🔧 Environment Variables

```bash
NODE_ENV=development
PORT=3001
DATABASE_URL=postgresql://postgres:password@localhost:5432/metaos
JWT_SECRET=$(openssl rand -base64 32)
CORS_ORIGIN=http://localhost:3000
```

---

## 🛡️ Security Gates

Every tool call must pass:
1. ✅ Agent installed?
2. ✅ Capability granted?
3. ✅ Policy allows?
4. ✅ User approved? (if needed)

---

## 📝 Audit Log Entry

```typescript
{
  userId: "user_123",
  agentId: "com.example.agent",
  tool: "calendar.createEvent",
  action: "tool_call_success",
  outcome: "executed",
  timestamp: "2025-12-18T..."
}
```

---

## 🎯 Policy Decisions

- `ALLOW` → Execute immediately
- `DENY` → Reject action
- `REQUIRE_APPROVAL` → Ask user

---

## 🔄 Approval Flow

1. Tool call → Policy requires approval
2. Create approval request
3. Return `approval_id` to agent
4. User approves via UI/API
5. Execute approved action
6. Log outcome

---

## 📦 Tool Registry

```typescript
// Register custom tool
toolRegistry.register('custom.action', async (args) => {
  // Your implementation
  return { success: true, data: result };
});
```

---

## 🐳 Docker Quick Start

```bash
# Start
docker-compose up -d

# Logs
docker-compose logs -f backend

# Stop
docker-compose down
```

---

## 📍 Default URLs

- **API:** http://localhost:3001/v1
- **Prisma Studio:** http://localhost:5555
- **PostgreSQL:** localhost:5432

---

## 🆘 Troubleshooting

**DB Error:**
```bash
# Check connection
psql $DATABASE_URL

# Reset (dev only)
pnpm prisma:migrate reset
```

**JWT Error:**
```bash
# New secret
openssl rand -base64 32
```

**CORS Error:**
```bash
# Update .env
CORS_ORIGIN=http://localhost:3000
```

---

## 📚 Key Files

- `src/main.ts` - Entry point
- `src/app.module.ts` - Root module
- `src/tools/tools.service.ts` - Tool gateway
- `src/policy/policy.service.ts` - Policy engine
- `prisma/schema.prisma` - Database schema
- `.env` - Environment config

---

## ⚡ Common Operations

**Create User:**
```bash
POST /v1/auth/signup
{"email":"user@example.com","password":"pass123"}
```

**Publish Agent:**
```bash
POST /v1/agents
{"id":"com.example.test","name":"Test","version":"0.1.0","capabilities":[]}
```

**Call Tool:**
```bash
POST /v1/tools/call
{"agent_id":"...","capability":"...","tool":"...","args":{}}
```

---

## 🎨 Response Formats

**Success:**
```json
{"status":"ok","result":{...}}
```

**Approval:**
```json
{"status":"approval_required","approval_id":"..."}
```

**Error:**
```json
{"statusCode":400,"message":"...","code":"..."}
```

---

## 🔥 Quick Deploy

**Render.com:**
1. Create PostgreSQL
2. Create Web Service (Docker)
3. Add env vars
4. Deploy ✅

**Fly.io:**
```bash
fly launch
fly postgres create
fly deploy
```

---

## 📖 Documentation

- API: `docs/api.md`
- Deploy: `docs/deployment.md`
- Start: `GETTING_STARTED.md`
- Example: `examples/travel-agent.ts`

---

**Keep this card handy. You'll use it daily. 📌**
