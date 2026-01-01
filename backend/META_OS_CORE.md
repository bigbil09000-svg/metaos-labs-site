# Meta-OS Core Architecture

## Overview

Meta-OS is an **AI-native operating system** powered entirely by DeepSeek AI. Unlike traditional operating systems with graphical interfaces, Meta-OS uses **natural language as the primary interface**, routing all user intents through an AI kernel that executes OS-level operations via function calling.

## Architecture Components

### 1. OS Kernel (`backend/src/core/os-kernel.service.ts`)

The **heart of Meta-OS**. Every user command flows through this service.

**Key Responsibilities:**
- Accept natural language input from users
- Send commands to DeepSeek AI with OS tool definitions
- Parse DeepSeek's function calls (tool calls)
- Route function calls to the Intent Router
- Generate natural language responses from execution results

**Flow:**
```
User Input → OS Kernel → DeepSeek AI (with tools) → Tool Calls → Intent Router → Subsystems → Response
```

**Example:**
```typescript
await osKernel.executeCommand({
  user_id: 1,
  input: "What's my battery level?",
});

// DeepSeek interprets this and calls:
// get_system_status({ metric: "battery" })
```

### 2. Intent Router (`backend/src/core/intent-router.service.ts`)

Routes DeepSeek's function calls to the appropriate OS subsystems.

**Supported Intent Types:**
- `agent_launch` - Launch installed agents/apps
- `agent_install` - Install new agents from marketplace
- `system_query` - Get system status (battery, storage, network)
- `device_control` - Control hardware (WiFi, Bluetooth, brightness)
- `data_query` - Query user data (contacts, calendar, files)

**Subsystem Mapping:**
```typescript
agent_launch    → AgentsService (future: Agent Runtime)
agent_install   → AgentsService
system_query    → SystemService
device_control  → SystemService
data_query      → DataService (not yet implemented)
```

### 3. DeepSeek Service (`backend/src/common/deepseek.service.ts`)

Handles all communication with DeepSeek AI API.

**Key Features:**
- **Function/Tool Calling Support** - Defines OS capabilities as tools
- **Conversation History Management** - Maintains context across turns
- **Error Handling** - Robust error handling for API failures

**Tool Definition Example:**
```typescript
{
  type: 'function',
  function: {
    name: 'launch_agent',
    description: 'Launch an installed agent/app by name',
    parameters: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Name of the agent' }
      },
      required: ['name']
    }
  }
}
```

### 4. Core Controller (`backend/src/core/core.controller.ts`)

Exposes the **unified OS endpoint**: `POST /v1/os/execute`

**Request:**
```json
{
  "input": "Turn on WiFi",
  "context": { /* optional context */ }
}
```

**Response:**
```json
{
  "success": true,
  "output": "🔧 WiFi enabled",
  "actions": [
    {
      "type": "control_device",
      "target": "{\"device\":\"wifi\",\"action\":\"on\"}",
      "result": { "success": true, "message": "WiFi enabled" }
    }
  ],
  "metadata": {
    "mode": "tool_execution",
    "tool_count": 1
  }
}
```

## OS Tools (Functions)

DeepSeek AI can call these OS-level functions:

| Tool | Description | Parameters |
|------|-------------|------------|
| `launch_agent` | Launch an installed agent | `name: string` |
| `install_agent` | Install new agent from marketplace | `agent_id: string` |
| `get_system_status` | Get system metrics | `metric: "battery"\|"storage"\|"network"\|"all"` |
| `control_device` | Control hardware | `device, action, value?` |
| `query_data` | Query user data | `data_type, query?` |

## Execution Modes

Meta-OS has two execution modes:

### 1. Tool Execution Mode
When DeepSeek identifies an actionable intent, it calls OS tools.

**Example:**
```
User: "Check my battery"
→ DeepSeek calls: get_system_status({ metric: "battery" })
→ Result: { level: 78%, charging: false }
→ Response: "Your battery is at 78% (not charging)"
```

### 2. Conversational Mode
When no tools are needed, DeepSeek responds conversationally.

**Example:**
```
User: "Hey, how are you?"
→ No tool calls
→ Response: "Hey! I'm doing great! What can I help you with?"
```

## Frontend Integration

### React Hook: `useOS()`

```typescript
import { useOS } from '@/lib/use-os';

function MyComponent() {
  const { execute, isLoading, error } = useOS();

  const handleCommand = async () => {
    const result = await execute("Turn on WiFi");
    console.log(result.output); // "🔧 WiFi enabled"
  };
}
```

### API Client

```typescript
import { metaosClient } from '@/lib/metaos-client';

const response = await metaosClient.executeOS("What's my battery?");
```

## Key Differences from Traditional OS

| Traditional OS | Meta-OS |
|----------------|---------|
| App icons/launchers | Natural language commands |
| Settings menus | AI-controlled configuration |
| Multiple REST endpoints | Single `/v1/os/execute` endpoint |
| Manual navigation | Intent-based routing |
| Click-based UI | Conversation-based UI |

## Future Enhancements

### 1. Agent Runtime Environment
- Sandboxed agent execution
- Capability-based permissions
- Resource limits
- Inter-agent communication

### 2. Device Controller Layer
- Real hardware abstraction (camera, mic, sensors)
- Permission management
- Battery optimization

### 3. Data Layer
- Unified data access (contacts, calendar, files)
- Privacy-preserving queries
- Cross-agent data sharing

### 4. Conversation Memory
- Long-term context retention
- User preference learning
- Proactive suggestions

### 5. Voice Interface
- Voice-first input
- Natural speech recognition
- Multi-language support

## Testing

Run the test suite:
```bash
cd backend
./test-os-kernel.sh
```

**Example Tests:**
- ✅ "What's my battery level?" → Battery query
- ✅ "Turn on WiFi" → Device control
- ✅ "Open WhatsApp" → Agent launch
- ✅ "Show all system info" → Comprehensive status
- ✅ "Hey, how are you?" → Conversational response

## Development Guide

### Adding a New OS Tool

1. **Define tool in `os-kernel.service.ts`:**
```typescript
{
  type: 'function',
  function: {
    name: 'send_message',
    description: 'Send a message to a contact',
    parameters: {
      type: 'object',
      properties: {
        contact: { type: 'string' },
        message: { type: 'string' }
      },
      required: ['contact', 'message']
    }
  }
}
```

2. **Add intent type in `intent-router.service.ts`:**
```typescript
case 'message_send':
  return await this.handleMessageSend(intent);
```

3. **Implement handler:**
```typescript
private async handleMessageSend(intent: Intent) {
  const { contact, message } = intent.params;
  // Implementation here
}
```

### Adding a New Subsystem

1. Create service: `backend/src/messaging/messaging.service.ts`
2. Create module: `backend/src/messaging/messaging.module.ts`
3. Import in `CoreModule`
4. Inject in `IntentRouterService`
5. Add routing logic

## API Documentation

### POST /v1/os/execute

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

**Request Body:**
```typescript
{
  input: string;           // Natural language command
  context?: {              // Optional context
    session_id?: string;
    previous_actions?: any[];
  };
}
```

**Response:**
```typescript
{
  success: boolean;
  output: string;          // Natural language response
  actions?: Array<{        // Executed actions (if any)
    type: string;
    target: string;
    result: any;
  }>;
  metadata?: {
    mode: 'tool_execution' | 'conversational';
    tool_count?: number;
  };
}
```

## Security Considerations

- All commands require JWT authentication
- Tool execution goes through zero-trust validation
- Agent installations require user approval
- Sensitive operations logged in audit trail
- Rate limiting on API calls

## Performance

- **Average Response Time:** 1-2 seconds
- **DeepSeek API Latency:** 800ms-1.5s
- **Tool Execution:** 50-200ms
- **Total End-to-End:** ~2 seconds

## Monitoring

Key metrics to track:
- OS kernel request count
- DeepSeek API success rate
- Tool call distribution
- Error rate by intent type
- Average response time

## Troubleshooting

**Issue:** DeepSeek not calling tools
- Check tool definitions are valid
- Verify system prompt includes tool guidance
- Review DeepSeek API response

**Issue:** Intent routing fails
- Check intent type mapping in Intent Router
- Verify subsystem service is injected
- Review error logs

**Issue:** Slow responses
- Check DeepSeek API latency
- Optimize tool execution
- Enable response caching

## Conclusion

Meta-OS Core represents a **paradigm shift** in operating system design. By putting AI at the center and using natural language as the primary interface, we eliminate the complexity of traditional UIs while unlocking powerful agent-driven capabilities.

**Next Steps:**
- [ ] Implement Agent Runtime Environment
- [ ] Build real Device Controller Layer  
- [ ] Add conversation memory
- [ ] Enable voice interface
- [ ] Deploy to production
