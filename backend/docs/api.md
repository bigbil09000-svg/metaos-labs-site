# METAOS Backend API Reference

**Base URL:** `http://localhost:3001/v1` (development) or `https://your-api.com/v1` (production)

**Authentication:** Bearer token in `Authorization` header

---

## Authentication

### Signup
```http
POST /auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword123",
  "name": "John Doe"
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2025-12-18T..."
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response:** Same as signup

### Get Current User
```http
GET /auth/me
Authorization: Bearer {token}
```

---

## Agent Registry

### Publish Agent
```http
POST /agents
Authorization: Bearer {token}
Content-Type: application/json

{
  "id": "com.metaoslabs.agent.travel",
  "name": "Travel Agent",
  "version": "0.1.0",
  "description": "AI agent for travel planning",
  "capabilities": [
    "calendar.read",
    "calendar.write",
    "messages.send"
  ],
  "author": "METAOS LABS",
  "homepage": "https://metaoslabs.com/agents/travel"
}
```

### List Agents
```http
GET /agents
```

**Response:**
```json
[
  {
    "id": "com.metaoslabs.agent.travel",
    "manifest": { ... },
    "version": "0.1.0",
    "createdAt": "2025-12-18T..."
  }
]
```

### Get Agent Details
```http
GET /agents/{agentId}
```

### Install Agent
```http
POST /agents/{agentId}/install
Authorization: Bearer {token}
```

**Response:**
```json
{
  "message": "Agent installed successfully"
}
```

### Grant Capability
```http
POST /agents/{agentId}/capabilities/{capability}/grant
Authorization: Bearer {token}
```

Example: `POST /agents/com.metaoslabs.agent.travel/capabilities/calendar.write/grant`

### Revoke Capability
```http
POST /agents/{agentId}/capabilities/{capability}/revoke
Authorization: Bearer {token}
```

---

## Tool Gateway (THE CORE)

### Call Tool
```http
POST /tools/call
Authorization: Bearer {token}
Content-Type: application/json

{
  "agent_id": "com.metaoslabs.agent.travel",
  "capability": "calendar.write",
  "tool": "calendar.createEvent",
  "args": {
    "title": "Flight to London",
    "start": "2026-01-05T10:00:00Z",
    "end": "2026-01-05T12:00:00Z"
  }
}
```

**Response (Allowed):**
```json
{
  "status": "ok",
  "result": {
    "event_id": "evt_123",
    "title": "Flight to London",
    "created": true
  }
}
```

**Response (Approval Required):**
```json
{
  "status": "approval_required",
  "approval_id": "appr_456",
  "preview": {
    "action": "Create calendar event",
    "details": "title: Flight to London, start: 2026-01-05T10:00:00Z"
  }
}
```

**Response (Denied):**
```json
{
  "status": "denied",
  "reason": "Agent not installed"
}
```

---

## Approvals

### Get Pending Approvals
```http
GET /approvals/pending
Authorization: Bearer {token}
```

**Response:**
```json
[
  {
    "id": "appr_456",
    "userId": "user_123",
    "agentId": "com.metaoslabs.agent.travel",
    "action": "Execute calendar.createEvent",
    "details": {
      "tool": "calendar.createEvent",
      "capability": "calendar.write",
      "args": { ... }
    },
    "status": "pending",
    "createdAt": "2025-12-18T..."
  }
]
```

### Get Approval Details
```http
GET /approvals/{approvalId}
Authorization: Bearer {token}
```

### Approve Action
```http
POST /approvals/{approvalId}/approve
Authorization: Bearer {token}
```

**Response:**
```json
{
  "message": "Approval granted"
}
```

### Deny Action
```http
POST /approvals/{approvalId}/deny
Authorization: Bearer {token}
```

**Response:**
```json
{
  "message": "Approval denied"
}
```

### Execute Approved Tool
```http
POST /tools/execute-approved/{approvalId}
Authorization: Bearer {token}

{
  "approvalId": "appr_456"
}
```

---

## Complete Flow Example

**Scenario:** Travel agent creates a calendar event

```bash
# 1. User logs in
curl -X POST http://localhost:3001/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Save token from response

# 2. Install travel agent
curl -X POST http://localhost:3001/v1/agents/com.metaoslabs.agent.travel/install \
  -H "Authorization: Bearer {token}"

# 3. Grant calendar.write capability
curl -X POST http://localhost:3001/v1/agents/com.metaoslabs.agent.travel/capabilities/calendar.write/grant \
  -H "Authorization: Bearer {token}"

# 4. Agent calls tool
curl -X POST http://localhost:3001/v1/tools/call \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "agent_id": "com.metaoslabs.agent.travel",
    "capability": "calendar.write",
    "tool": "calendar.createEvent",
    "args": {
      "title": "Flight to London",
      "start": "2026-01-05T10:00:00Z",
      "end": "2026-01-05T12:00:00Z"
    }
  }'

# 5. If approval required, get approval ID from response
# Then check pending approvals
curl -X GET http://localhost:3001/v1/approvals/pending \
  -H "Authorization: Bearer {token}"

# 6. User approves
curl -X POST http://localhost:3001/v1/approvals/{approvalId}/approve \
  -H "Authorization: Bearer {token}"

# 7. Execute approved action
curl -X POST http://localhost:3001/v1/tools/execute-approved/{approvalId} \
  -H "Authorization: Bearer {token}" \
  -d '{"approvalId":"{approvalId}"}'
```

---

## Error Responses

All errors follow this format:
```json
{
  "statusCode": 400,
  "message": "Error description",
  "code": "ERROR_CODE",
  "timestamp": "2025-12-18T..."
}
```

**Common Error Codes:**
- `UNAUTHORIZED` (401)
- `FORBIDDEN` (403)
- `NOT_FOUND` (404)
- `CONFLICT` (409)
- `VALIDATION_ERROR` (400)

---

## Rate Limits

- Default: 100 requests per minute per IP
- Authenticated: 1000 requests per minute per user
- Tool calls: 10 per minute per agent

---

## Webhooks (Future)

Subscribe to events:
- `agent.installed`
- `approval.created`
- `approval.resolved`
- `tool.executed`
