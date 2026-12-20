# 🔌 Frontend-Backend Integration Complete

## ✅ What Was Added

### **1. API Client** ([lib/metaos-client.ts](lib/metaos-client.ts))
- Centralized API communication
- Automatic token management
- Type-safe methods for all endpoints
- localStorage persistence

### **2. Auth Context** ([lib/auth-context.tsx](lib/auth-context.tsx))
- React context for authentication state
- Login/signup/logout methods
- Auto-load user on mount
- Global auth state

### **3. Custom Hooks**
- [lib/use-agents.ts](lib/use-agents.ts) - Agent management
- [lib/use-tools.ts](lib/use-tools.ts) - Tool execution
- [lib/use-approvals.ts](lib/use-approvals.ts) - Approval workflow

### **4. UI Pages**
- [app/login/page.tsx](app/login/page.tsx) - Auth page
- [app/dashboard/page.tsx](app/dashboard/page.tsx) - Agent control panel

---

## 🚀 Quick Setup

### **1. Create .env.local**

```bash
# In your workspace root
cp .env.local.example .env.local

# Edit .env.local
NEXT_PUBLIC_API_URL=http://localhost:3001/v1
```

### **2. Install & Run**

```bash
# Frontend (already installed)
npm run dev

# Backend (in another terminal)
cd backend
pnpm start:dev
```

### **3. Test It**

1. Go to http://localhost:3000/login
2. Create account
3. Go to http://localhost:3000/dashboard
4. See live backend integration! ✅

---

## 🔗 How It Works

```typescript
// Example: Login
import { useAuth } from '@/lib/auth-context';

const { login, user } = useAuth();
await login('user@example.com', 'password');
// Token automatically saved, user state updated
```

```typescript
// Example: Call Tool
import { useTools } from '@/lib/use-tools';

const { callTool } = useTools();
const response = await callTool({
  agent_id: 'com.example.agent',
  capability: 'calendar.read',
  tool: 'calendar.listEvents',
  args: {}
});
```

---

## 📡 Production Setup

### **Update for Production**

```bash
# .env.production.local
NEXT_PUBLIC_API_URL=https://metaos-labs-site-v605.onrender.com/v1
```

That's it! The frontend will automatically use the production API.

---

## 🎯 What's Connected

✅ Authentication (login/signup/logout)  
✅ Agent Registry (list/install/grant)  
✅ Tool Gateway (call tools)  
✅ Approvals (approve/deny)  
✅ Auto token management  
✅ Error handling  
✅ Loading states  

---

## 🧪 Test the Full Stack

```bash
# Terminal 1: Backend
cd backend
pnpm start:dev

# Terminal 2: Frontend
npm run dev

# Terminal 3: Test
curl http://localhost:3001/v1/agents
```

**Everything is connected! 🎉**
