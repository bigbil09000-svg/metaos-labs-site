# 🚀 METAOS Backend - Quick Start

Welcome to the METAOS LABS backend! This is a production-grade OS-level platform for agent orchestration.

---

## ⚡ Quick Start (5 minutes)

### 1. Install Dependencies

```bash
cd backend
pnpm install
```

### 2. Set Up Database

**Option A: Local PostgreSQL**
```bash
# Create local database
createdb metaos

# Copy environment file
cp .env.example .env

# Edit .env and set:
# DATABASE_URL=postgresql://postgres:password@localhost:5432/metaos
# JWT_SECRET=$(openssl rand -base64 32)
```

**Option B: Supabase (Recommended)**
1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Copy connection string to `.env`

### 3. Generate Prisma Client

```bash
pnpm prisma:generate
```

### 4. Run Migrations

```bash
pnpm prisma:migrate
```

### 5. Start Development Server

```bash
pnpm start:dev
```

✅ **API running at:** `http://localhost:3001/v1`

---

## 🧪 Test It Out

### 1. Create a User

```bash
curl -X POST http://localhost:3001/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'
```

Save the `token` from the response.

### 2. Publish an Agent

```bash
curl -X POST http://localhost:3001/v1/agents \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "com.example.test-agent",
    "name": "Test Agent",
    "version": "0.1.0",
    "capabilities": ["calendar.read", "messages.send"]
  }'
```

### 3. Install the Agent

```bash
curl -X POST http://localhost:3001/v1/agents/com.example.test-agent/install \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 4. Grant a Capability

```bash
curl -X POST http://localhost:3001/v1/agents/com.example.test-agent/capabilities/calendar.read/grant \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 5. Call a Tool

```bash
curl -X POST http://localhost:3001/v1/tools/call \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "agent_id": "com.example.test-agent",
    "capability": "calendar.read",
    "tool": "calendar.listEvents",
    "args": {}
  }'
```

🎉 **It works!**

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── main.ts                 # Entry point
│   ├── app.module.ts           # Root module
│   │
│   ├── auth/                   # 🔐 Authentication
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── jwt.strategy.ts
│   │   └── jwt-auth.guard.ts
│   │
│   ├── agents/                 # 🤖 Agent Registry
│   │   ├── agents.controller.ts
│   │   └── agents.service.ts
│   │
│   ├── tools/                  # ⚙️ Tool Gateway (CORE)
│   │   ├── tools.controller.ts
│   │   ├── tools.service.ts
│   │   └── tool-registry.ts
│   │
│   ├── approvals/              # ✅ Approval Engine
│   │   ├── approvals.controller.ts
│   │   └── approvals.service.ts
│   │
│   ├── policy/                 # 🛡️ Policy Engine
│   │   └── policy.service.ts
│   │
│   ├── audit/                  # 📝 Audit Logging
│   │   └── audit.service.ts
│   │
│   └── common/                 # 🔧 Utilities
│       ├── db.ts
│       ├── errors.ts
│       ├── schemas.ts
│       └── types.ts
│
├── prisma/
│   └── schema.prisma           # Database schema
│
├── docs/
│   ├── api.md                  # API documentation
│   └── deployment.md           # Deployment guide
│
├── examples/
│   └── travel-agent.ts         # Example agent
│
├── Dockerfile
├── docker-compose.yml
└── package.json
```

---

## 🔑 Key Concepts

### 1. **Agent Manifest**
Every agent declares what it can do:
```typescript
{
  id: "com.yourcompany.agent-name",
  name: "Human Readable Name",
  version: "0.1.0",
  capabilities: ["calendar.read", "messages.send"]
}
```

### 2. **Tool Gateway**
**ALL OS actions** go through `/v1/tools/call`:
```typescript
{
  agent_id: "com.example.agent",
  capability: "calendar.write",
  tool: "calendar.createEvent",
  args: { ... }
}
```

### 3. **Zero-Trust Security**
Every tool call requires:
1. ✅ Agent installed
2. ✅ Capability granted
3. ✅ Policy check passed
4. ✅ User approval (if needed)

### 4. **Approval Flow**
Sensitive actions return:
```json
{
  "status": "approval_required",
  "approval_id": "appr_123",
  "preview": {
    "action": "Create calendar event",
    "details": "..."
  }
}
```

User approves via: `POST /v1/approvals/{id}/approve`

### 5. **Audit Logging**
Everything is logged:
- Who did what
- When
- What happened
- Outcome

---

## 📚 Documentation

- **API Reference:** [docs/api.md](docs/api.md)
- **Deployment Guide:** [docs/deployment.md](docs/deployment.md)
- **Example Agent:** [examples/travel-agent.ts](examples/travel-agent.ts)

---

## 🛠️ Development Commands

```bash
# Install dependencies
pnpm install

# Start dev server (watch mode)
pnpm start:dev

# Build for production
pnpm build

# Run production build
pnpm start:prod

# Database
pnpm prisma:generate    # Generate Prisma client
pnpm prisma:migrate     # Run migrations
pnpm prisma:studio      # Open database GUI

# Testing
pnpm test               # Run tests
pnpm test:watch         # Watch mode
pnpm test:cov           # Coverage

# Code quality
pnpm lint               # Lint code
pnpm format             # Format code
```

---

## 🐳 Docker Quick Start

```bash
# Start everything (database + backend)
docker-compose up -d

# View logs
docker-compose logs -f backend

# Stop
docker-compose down
```

---

## 🔧 Environment Variables

```bash
# Server
NODE_ENV=development
PORT=3001

# Database (Supabase or local)
DATABASE_URL=postgresql://...

# JWT
JWT_SECRET=your-secret-key

# CORS
CORS_ORIGIN=http://localhost:3000
```

Generate secure JWT secret:
```bash
openssl rand -base64 32
```

---

## 🚀 Deploy to Production

### Option 1: Render.com (Easiest)
1. Push to GitHub
2. Create PostgreSQL database on Render
3. Create Web Service (Docker)
4. Add environment variables
5. Deploy ✅

### Option 2: Fly.io (Best Performance)
```bash
fly launch
fly postgres create
fly postgres attach
fly deploy
```

See [docs/deployment.md](docs/deployment.md) for detailed guides.

---

## 🧩 Next Steps

1. **Connect your frontend** to the API
2. **Build your first agent** (see [examples/travel-agent.ts](examples/travel-agent.ts))
3. **Add custom tools** in [src/tools/tool-registry.ts](src/tools/tool-registry.ts)
4. **Configure policies** in [src/policy/policy.service.ts](src/policy/policy.service.ts)
5. **Deploy to production** (see [docs/deployment.md](docs/deployment.md))

---

## 📖 Learning Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Fastify Documentation](https://www.fastify.io)
- [Supabase Documentation](https://supabase.com/docs)

---

## ❓ Troubleshooting

**Database connection error?**
```bash
# Check DATABASE_URL in .env
echo $DATABASE_URL

# Test connection
psql $DATABASE_URL

# Reset database (dev only!)
pnpm prisma:migrate reset
```

**JWT errors?**
```bash
# Regenerate secret
openssl rand -base64 32

# Update .env with new JWT_SECRET
```

**CORS errors?**
```bash
# Update CORS_ORIGIN in .env to match frontend URL
# Example: CORS_ORIGIN=http://localhost:3000
```

---

## 🎯 This is PRODUCTION-READY

- ✅ Type-safe (TypeScript)
- ✅ Database migrations (Prisma)
- ✅ Authentication (JWT)
- ✅ Authorization (Capabilities)
- ✅ Validation (Zod)
- ✅ Error handling
- ✅ Audit logging
- ✅ Docker support
- ✅ API documentation
- ✅ Deployment guides

**Start building your OS. 🚀**
