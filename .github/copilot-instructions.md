# METAOS LABS Codebase Guide

## Architecture Overview

This is a **full-stack OS-level agent orchestration platform** with three main components:

1. **Backend** (`backend/`) - NestJS + Fastify API with zero-trust tool gateway
2. **Frontend** (root) - Next.js 14 App Router marketing site + dashboard
3. **CLI** (`cli/`) - Command-line interface for agent development

### The Big Picture: Zero-Trust Agent Architecture

The core architectural concept is the **Tool Gateway** (`backend/src/tools/tools.service.ts`), which enforces a 4-step validation pipeline for every OS action:

1. **Agent Installation Check** - Is the agent installed for this user?
2. **Capability Grant Check** - Has the user granted this specific capability?
3. **Policy Evaluation** - Does the policy engine allow/deny/require approval?
4. **Audit Logging** - Record every action (success or failure)

This isn't standard REST CRUD - every tool execution flows through `POST /v1/tools/call` with the request structure:
```json
{
  "agent_id": "com.example.agent",
  "capability": "calendar.write",
  "tool": "calendar.createEvent",
  "args": {...}
}
```

## Critical Development Workflows

### Backend Development
**ALWAYS use pnpm** (not npm/yarn) in `backend/`:
```bash
cd backend
pnpm install
pnpm prisma:generate    # After schema changes or fresh clone
pnpm prisma:migrate     # Create/apply migrations
pnpm start:dev          # Runs on :3001
```

**Database workflow**: Prisma migrations are the source of truth. Never modify DB directly. Schema is in `backend/prisma/schema.prisma`.

### Frontend Development
**Uses npm** (not pnpm) at workspace root:
```bash
npm run dev  # Runs on :3000
```

**API Connection**: Frontend communicates via centralized client (`lib/metaos-client.ts`), NOT direct fetch calls. Always use the client methods or custom hooks (`lib/use-agents.ts`, `lib/use-tools.ts`, `lib/use-approvals.ts`).

### Environment Variables
- Backend: `backend/.env` - requires `DATABASE_URL`, `JWT_SECRET`
- Frontend: `.env.local` - requires `NEXT_PUBLIC_API_URL=http://localhost:3001/v1`

## Project-Specific Conventions

### Backend Patterns

**API Versioning**: All endpoints prefixed with `/v1` (set in `backend/src/main.ts`). Never hardcode API paths without the version prefix.

**Policy Engine Pattern**: The PolicyService (`backend/src/policy/policy.service.ts`) returns one of three decisions:
- `PolicyDecision.ALLOW` - Execute immediately
- `PolicyDecision.DENY` - Reject
- `PolicyDecision.REQUIRE_APPROVAL` - Create approval record, return `approval_id`

**Service Layer Pattern**: Controllers are thin - all business logic lives in services. Example: `tools.controller.ts` delegates to `tools.service.ts`, which coordinates `AgentsService`, `PolicyService`, `ApprovalsService`, and `AuditService`.

**Prisma Naming**: Database tables use snake_case (`agent_installs`, `capability_grants`), TypeScript models use camelCase. Prisma handles the mapping via `@@map("table_name")`.

### Frontend Patterns

**Auth Context**: Global auth state via React Context (`lib/auth-context.tsx`). All protected pages check `useAuth().isAuthenticated` and redirect to `/login` if false.

**No Direct API Calls**: Use the singleton `metaosClient` from `lib/metaos-client.ts`. It handles:
- Automatic JWT token injection from localStorage
- Token persistence across page reloads
- Error handling

**Custom Hooks Pattern**: Complex state management (agents, tools, approvals) uses custom hooks that wrap the metaos client. Example: `useAgents()` provides `listAgents()`, `installAgent()`, `grantCapability()`.

**Styling**: Tailwind CSS with custom glass morphism utilities. Use `glass` className for the signature frosted glass effect. No CSS modules or styled-components.

## Critical Files to Understand

**Backend Core**:
- `backend/src/tools/tools.service.ts` - THE gateway, understand this first
- `backend/src/policy/policy.service.ts` - Policy rules (sensitive vs read-only capabilities)
- `backend/prisma/schema.prisma` - Complete data model (6 tables: users, agents, agent_installs, capability_grants, approvals, audit_logs)

**Frontend Integration**:
- `lib/metaos-client.ts` - All backend communication
- `lib/auth-context.tsx` - Global auth state
- `app/dashboard/page.tsx` - Example of protected route with auth

## Common Gotchas

1. **Port confusion**: Backend runs on `:3001`, frontend on `:3000`. CORS is configured in `backend/src/main.ts`.

2. **Agent ID format**: Agent IDs follow reverse domain notation (`com.company.agent-name`), enforced in validation.

3. **Prisma client sync**: After any schema change, run `pnpm prisma:generate` in backend/ before starting the server.

4. **JWT tokens**: Backend expects `Authorization: Bearer <token>` header. Frontend metaos client handles this automatically via localStorage.

5. **Capability naming**: Capabilities use dot notation (`calendar.read`, `messages.send`). The first segment is the domain, second is the action.

6. **Tool registry pattern**: Tools are registered in `backend/src/tools/tool-registry.ts`. To add a new tool, register the implementation there and ensure the capability is declared in agent manifests.

## Testing Workflow

**Manual API testing** (examples in `backend/GETTING_STARTED.md`):
```bash
# 1. Create user
curl -X POST http://localhost:3001/v1/auth/signup -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"pass123","name":"Test"}'

# 2. Login (save token)
curl -X POST http://localhost:3001/v1/auth/login -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"pass123"}'

# 3. Use token
curl -H "Authorization: Bearer <token>" http://localhost:3001/v1/auth/me
```

**Database inspection**: Use `pnpm prisma:studio` (not pgAdmin) for GUI database browsing during development.

## Documentation References

- **Backend API**: `backend/docs/api.md`
- **Quick Reference**: `backend/QUICK_REFERENCE.md` - API endpoints cheatsheet
- **Deployment**: `DEPLOYMENT_CHECKLIST.md` - Production deployment steps
- **Integration Guide**: `INTEGRATION.md` - Frontend-backend connection details
