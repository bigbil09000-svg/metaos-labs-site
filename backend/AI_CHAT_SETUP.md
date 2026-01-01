# 🤖 AI Chat & System Control Integration

This guide covers the new AI chat and system control features added to the METAOS backend.

## 🎯 What Was Added

### 1. **DeepSeek AI Integration**
- Location: `backend/src/common/deepseek.service.ts`
- Conversational AI core using DeepSeek API
- Context-aware responses with conversation history
- System-optimized prompts for Meta-OS experience

### 2. **Chat Module**
- **Service**: `backend/src/chat/chat.service.ts`
- **Controller**: `backend/src/chat/chat.controller.ts`
- **Database**: New `chat_messages` table in Prisma schema
- Features:
  - Send messages to AI and get responses
  - Retrieve conversation history
  - Clear chat sessions

### 3. **System Module**
- **Service**: `backend/src/system/system.service.ts`
- **Controller**: `backend/src/system/system.controller.ts`
- Mock system commands (open apps, adjust volume, check battery, WiFi, etc.)
- System status endpoint (battery, storage, memory, notifications)

---

## 🚀 Setup Instructions

### 1. Install Dependencies
```bash
cd backend
pnpm install
```

### 2. Update Environment Variables
Add to your `backend/.env`:
```bash
# AI Services
DEEPSEEK_API_KEY=your-deepseek-api-key-here
```

**Get your DeepSeek API key**:
1. Visit https://platform.deepseek.com/
2. Sign up for an account
3. Navigate to API Keys
4. Create a new API key
5. Copy and paste into `.env`

### 3. Run Database Migration
```bash
cd backend
pnpm prisma:generate
pnpm prisma:migrate
```

This creates the new `chat_messages` table.

### 4. Start Backend
```bash
cd backend
pnpm start:dev
```

---

## 📡 API Endpoints

### Chat Endpoints

#### **POST /v1/chat**
Send a message to Meta-OS AI

**Request**:
```json
{
  "message": "What's my battery level?",
  "session_id": "user-123",
  "message_type": "text"
}
```

**Response**:
```json
{
  "id": "uuid",
  "session_id": "user-123",
  "user_id": "user-id",
  "message": "What's my battery level?",
  "response": "Your battery is at 78%",
  "message_type": "text",
  "timestamp": "2026-01-01T12:00:00Z"
}
```

#### **GET /v1/chat/history/:sessionId**
Get conversation history

**Query params**:
- `limit` (optional, default: 50)

**Response**:
```json
[
  {
    "id": "uuid",
    "session_id": "user-123",
    "message": "What's my battery level?",
    "response": "Your battery is at 78%",
    "timestamp": "2026-01-01T12:00:00Z"
  }
]
```

#### **DELETE /v1/chat/history/:sessionId**
Clear conversation history

**Response**:
```json
{
  "message": "Chat history cleared"
}
```

---

### System Endpoints

#### **POST /v1/system/command**
Execute a system command

**Request**:
```json
{
  "command": "open whatsapp",
  "parameters": {}
}
```

**Response**:
```json
{
  "success": true,
  "message": "Opening whatsapp",
  "data": {
    "action": "open_app",
    "app": "whatsapp"
  }
}
```

**Supported Commands**:
- `open [app_name]` - Open an app
- `volume` - Adjust volume (include `parameters.level`)
- `battery` - Check battery status
- `wifi` - Check WiFi status
- `brightness` - Adjust brightness (include `parameters.level`)
- `bluetooth` - Toggle Bluetooth

#### **GET /v1/system/status**
Get system status

**Response**:
```json
{
  "battery": {
    "level": 78,
    "charging": false,
    "timeRemaining": "4h 23m"
  },
  "wifi": {
    "connected": true,
    "network": "Home-WiFi",
    "signal": "strong"
  },
  "storage": {
    "used": 45,
    "total": 128,
    "unit": "GB",
    "percentage": 35
  },
  "memory": {
    "used": 60,
    "total": 100,
    "unit": "GB",
    "percentage": 60
  },
  "apps_running": 12,
  "notifications": 3
}
```

---

## 🧪 Testing Examples

### Test AI Chat
```bash
# Login first
TOKEN=$(curl -X POST http://localhost:3001/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}' \
  | jq -r '.token')

# Send chat message
curl -X POST http://localhost:3001/v1/chat \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Open WhatsApp",
    "session_id": "test-session"
  }'

# Get chat history
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:3001/v1/chat/history/test-session
```

### Test System Commands
```bash
# Execute command
curl -X POST http://localhost:3001/v1/system/command \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "command": "open calendar"
  }'

# Get system status
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:3001/v1/system/status
```

---

## 🏗️ Architecture

### Conversation Flow
```
User → Frontend → POST /v1/chat
                      ↓
                  ChatController
                      ↓
                  ChatService
                      ↓
        ┌─────────────┴─────────────┐
        ↓                           ↓
  Fetch history              DeepSeekService
  from database                     ↓
        ↓                    Call DeepSeek API
        └─────────────┬─────────────┘
                      ↓
              Store in database
                      ↓
              Return response
```

### DeepSeek AI System Prompt
The AI is configured to handle:
1. **Device Control**: "Open app X", "Set volume to 50%"
2. **Task Management**: "Remind me to...", "Schedule meeting"
3. **Information Queries**: "What's the weather?", "Battery level?"
4. **Agent Management**: "Install calendar agent"

---

## 🔐 Security Notes

- All endpoints require JWT authentication
- Chat history is isolated by `session_id`
- User ID is automatically attached from JWT token
- System commands are mocked for demo (no actual OS access)

---

## 🎨 Frontend Integration

Update your `lib/metaos-client.ts` with these new methods:

```typescript
// Chat methods
async sendChatMessage(message: string, sessionId: string = 'default') {
  return this.request('/chat', {
    method: 'POST',
    body: JSON.stringify({ message, session_id: sessionId }),
  });
}

async getChatHistory(sessionId: string, limit?: number) {
  const params = limit ? `?limit=${limit}` : '';
  return this.request(`/chat/history/${sessionId}${params}`);
}

// System methods
async executeSystemCommand(command: string, parameters?: any) {
  return this.request('/system/command', {
    method: 'POST',
    body: JSON.stringify({ command, parameters }),
  });
}

async getSystemStatus() {
  return this.request('/system/status');
}
```

---

## 📝 Next Steps

1. **Create Chat UI**: Build a chat interface in your frontend (`app/chat/page.tsx`)
2. **System Dashboard**: Display system status in your dashboard
3. **Voice Input**: Add voice-to-text for conversational commands
4. **Agent Integration**: Connect chat to your existing agent system
5. **Real Commands**: Replace mock commands with actual OS integrations (when ready)

---

## 🐛 Troubleshooting

**DeepSeek API Errors**:
- Check API key is valid
- Verify `DEEPSEEK_API_KEY` in `.env`
- Check DeepSeek service logs: `backend/src/common/deepseek.service.ts`

**Database Errors**:
- Run migrations: `pnpm prisma:migrate`
- Regenerate client: `pnpm prisma:generate`
- Check `chat_messages` table exists: `pnpm prisma:studio`

**Authentication Errors**:
- Ensure JWT token is valid
- Check token in request headers: `Authorization: Bearer <token>`
