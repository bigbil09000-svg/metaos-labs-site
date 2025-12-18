# 🚀 METAOS LABS - Complete Full-Stack Platform

**Production-ready OS-level platform with agent orchestration, zero-trust security, and complete audit trail.**

---

## 📦 What You Have

### **Backend** ([backend/](backend/))
- Production NestJS API
- Zero-trust tool gateway
- Agent registry
- Approval engine
- Complete audit system
- PostgreSQL + Prisma

### **Frontend** (Next.js 14)
- Auth pages (login/signup)
- Agent dashboard
- Approval interface
- Real-time backend integration
- Responsive design

---

## ⚡ Quick Start (Local Development)

### **1. Start Backend**

```bash
cd backend

# Install dependencies
pnpm install

# Set up environment
cp .env.example .env
# Edit .env: Add DATABASE_URL and JWT_SECRET

# Generate Prisma client
pnpm prisma:generate

# Run migrations
pnpm prisma:migrate

# Start server
pnpm start:dev
```

✅ Backend running at: http://localhost:3001/v1

### **2. Start Frontend**

```bash
# From workspace root

# Install dependencies (if not already)
npm install

# Start dev server
npm run dev
```

✅ Frontend running at: http://localhost:3000

### **3. Test It**

1. Go to http://localhost:3000/login
2. Create an account
3. Visit http://localhost:3000/dashboard
4. Install agents, grant capabilities, test tools!

---

## 🌐 Production Deployment

See [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) for complete guide.

**Quick Deploy:**

1. **Backend** → Render.com (15 min)
2. **Frontend** → Vercel (5 min)
3. **Connect** → Update NEXT_PUBLIC_API_URL
4. **Ship** 🚀

---

## 📚 Documentation

- **Getting Started:** [backend/GETTING_STARTED.md](backend/GETTING_STARTED.md)
- **API Reference:** [backend/docs/api.md](backend/docs/api.md)
- **Deployment:** [backend/docs/deployment.md](backend/docs/deployment.md)
- **Integration:** [INTEGRATION.md](INTEGRATION.md)
- **Quick Reference:** [backend/QUICK_REFERENCE.md](backend/QUICK_REFERENCE.md)

---

## 🏗️ Architecture

```
┌─────────────────┐
│  Next.js App    │  ← You are here
│  (Frontend)     │
└────────┬────────┘
         │ HTTPS/JWT
┌────────▼────────┐
│  NestJS API     │  ← backend/
│  (Backend)      │
└────────┬────────┘
         │ Prisma
┌────────▼────────┐
│  PostgreSQL     │  ← Supabase/Render
└─────────────────┘
```

---

## 🔑 Key Features

✅ **Zero-Trust Security** - Every action requires explicit permission  
✅ **Tool Gateway** - Centralized OS action execution  
✅ **Approval Flow** - User control over sensitive operations  
✅ **Complete Audit** - Every action logged  
✅ **Type-Safe** - TypeScript end-to-end  
✅ **Production-Ready** - Docker, migrations, docs  

---

## 🎯 API Endpoints

```
POST   /v1/auth/signup           # Create account
POST   /v1/auth/login            # Get JWT token
GET    /v1/auth/me               # Current user

GET    /v1/agents                # List agents
POST   /v1/agents                # Publish agent
POST   /v1/agents/:id/install    # Install agent

POST   /v1/tools/call            # Execute tool (THE CORE)

GET    /v1/approvals/pending     # Pending approvals
POST   /v1/approvals/:id/approve # Approve action
```

---

## 🔧 Tech Stack

**Backend:**
- NestJS (TypeScript)
- Fastify (HTTP server)
- Prisma (ORM)
- PostgreSQL (Database)
- JWT (Auth)
- Zod (Validation)

**Frontend:**
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS

---

## 📁 Project Structure

```
.
├── app/                    # Next.js pages
│   ├── login/             # Auth page
│   └── dashboard/         # Agent control
│
├── lib/                    # Frontend utilities
│   ├── metaos-client.ts   # API client
│   ├── auth-context.tsx   # Auth state
│   └── use-*.ts           # React hooks
│
├── backend/               # NestJS backend
│   ├── src/
│   │   ├── auth/         # Authentication
│   │   ├── agents/       # Agent registry
│   │   ├── tools/        # Tool gateway ⭐
│   │   ├── approvals/    # Approval engine
│   │   ├── policy/       # Policy engine
│   │   └── audit/        # Audit logging
│   │
│   ├── prisma/
│   │   └── schema.prisma # Database schema
│   │
│   ├── docs/             # Documentation
│   └── examples/         # Example agents
│
└── DEPLOYMENT_CHECKLIST.md
```

---

## 🧪 Example: Agent Flow

```typescript
// 1. User signs up
await login('user@example.com', 'password');

// 2. Publish agent
await publishAgent({
  id: 'com.example.calendar',
  name: 'Calendar Agent',
  version: '0.1.0',
  capabilities: ['calendar.read', 'calendar.write']
});

// 3. Install agent
await installAgent('com.example.calendar');

// 4. Grant capability
await grantCapability('com.example.calendar', 'calendar.write');

// 5. Call tool
const response = await callTool({
  agent_id: 'com.example.calendar',
  capability: 'calendar.write',
  tool: 'calendar.createEvent',
  args: { title: 'Meeting', start: '2026-01-05T10:00:00Z' }
});

// 6. If approval required
if (response.status === 'approval_required') {
  await approveAction(response.approval_id);
}
```

---

## 🚀 Deployment Status

### Local Development
- [x] Backend running
- [x] Frontend running
- [x] Database connected
- [x] Auth working
- [x] Agent flow working

### Production
- [ ] Backend deployed (Render)
- [ ] Frontend deployed (Vercel)
- [ ] Database provisioned
- [ ] Environment variables set
- [ ] DNS configured
- [ ] SSL active

**Follow [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) to deploy!**

---

## 🎓 Next Steps

1. **Test locally** - Run both backend and frontend
2. **Deploy backend** - Render.com (15 min)
3. **Deploy frontend** - Vercel (5 min)
4. **Build agents** - Use the platform!
5. **Add features** - Extend with custom tools

---

## 📞 Support

- **Backend Docs:** [backend/README.md](backend/README.md)
- **API Docs:** [backend/docs/api.md](backend/docs/api.md)
- **Integration:** [INTEGRATION.md](INTEGRATION.md)

---

## 🏆 You Built This

A complete, production-ready OS-level platform with:
- ✅ Full-stack architecture
- ✅ Zero-trust security
- ✅ Agent orchestration
- ✅ Real-time approvals
- ✅ Complete audit trail
- ✅ Scalable infrastructure

**Ship it! 🚀**
