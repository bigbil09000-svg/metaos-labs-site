# 🚀 Quick Start - AI Chat Integration

## Step-by-Step Setup

### 1. Add DeepSeek API Key to Environment
```bash
cd backend
echo "DEEPSEEK_API_KEY=your-api-key-here" >> .env
```

Get your API key from: https://platform.deepseek.com/

### 2. Generate Prisma Client & Run Migration
```bash
cd backend
pnpm prisma:generate
pnpm prisma:migrate dev --name add_chat_messages
```

This will:
- Generate Prisma client with the new `chat_messages` model
- Create and apply the migration to add the `chat_messages` table

### 3. Start Backend
```bash
cd backend
pnpm start:dev
```

Backend will run at: `http://localhost:3001/v1`

---

## ✅ Verify Installation

### 1. Check Logs
You should see:
```
Meta-OS Backend started successfully
```

### 2. Test Chat Endpoint
```bash
# First, login to get token
TOKEN=$(curl -s -X POST http://localhost:3001/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}' \
  | jq -r '.token')

# Test chat
curl -X POST http://localhost:3001/v1/chat \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello, what can you do?",
    "session_id": "test"
  }' | jq
```

### 3. Test System Status
```bash
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:3001/v1/system/status | jq
```

---

## 📊 Database Schema

The new `chat_messages` table:

```prisma
model chat_messages {
  id           String   @id @default(uuid())
  session_id   String
  user_id      String?
  message      String
  response     String
  message_type String   @default("text")
  timestamp    DateTime @default(now())

  @@index([session_id])
  @@index([user_id])
  @@index([timestamp])
}
```

View in Prisma Studio:
```bash
cd backend
pnpm prisma:studio
```

---

## 🔧 Common Commands

```bash
# Backend
cd backend
pnpm install              # Install dependencies
pnpm prisma:generate      # Generate Prisma client
pnpm prisma:migrate       # Run migrations
pnpm start:dev            # Start dev server
pnpm prisma:studio        # Open database GUI

# Check if DeepSeek is configured
grep DEEPSEEK_API_KEY backend/.env
```

---

## 🎯 What You Can Do Now

1. **Chat with AI**: Send messages to Meta-OS AI core
2. **System Commands**: Execute mock OS commands
3. **System Status**: Get device status (battery, WiFi, storage, etc.)
4. **Conversation History**: Retrieve and manage chat sessions

---

## 📚 Documentation

- **Full Setup Guide**: `backend/AI_CHAT_SETUP.md`
- **API Reference**: `backend/QUICK_REFERENCE.md`
- **Architecture**: `backend/README.md`
