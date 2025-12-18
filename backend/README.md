# METAOS LABS Backend

Production-grade OS-level backend service for METAOS LABS platform.

## Architecture

Zero-trust agent orchestration system with:
- **Agent Registry**: Publish and install agents with manifest-based capabilities
- **Tool Gateway**: Centralized OS action execution with policy enforcement
- **Approval Engine**: User-controlled permission flow for sensitive operations
- **Audit System**: Complete accountability for every action
- **Policy Engine**: Zero-trust validation layer

## Tech Stack

- **NestJS** (TypeScript) - Enterprise-grade backend framework
- **Fastify** - High-performance HTTP server
- **PostgreSQL** (Supabase) - Production database
- **Prisma** - Type-safe ORM
- **JWT** - Secure authentication
- **Zod** - Runtime validation

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL (or Supabase account)
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Set up environment
cp .env.example .env
# Edit .env with your database credentials

# Generate Prisma client
pnpm prisma:generate

# Run migrations
pnpm prisma:migrate

# Start development server
pnpm start:dev
```

The API will be available at `http://localhost:3001`

## Project Structure

```
src/
├── main.ts              # Application entry point
├── app.module.ts        # Root module
├── auth/                # Authentication & authorization
├── agents/              # Agent registry & management
├── tools/               # Tool gateway & execution
├── approvals/           # Approval workflow
├── policy/              # Policy engine
├── audit/               # Audit logging
└── common/              # Shared utilities
```

## API Endpoints

### Authentication
- `POST /v1/auth/login` - User login
- `POST /v1/auth/logout` - User logout
- `GET /v1/auth/me` - Get current user

### Agent Registry
- `POST /v1/agents` - Publish agent manifest
- `GET /v1/agents` - List all agents
- `GET /v1/agents/:id` - Get agent details
- `POST /v1/agents/:id/install` - Install agent for user

### Tool Gateway
- `POST /v1/tools/call` - Execute tool with policy validation

### Approvals
- `POST /v1/approvals/:id/approve` - Approve pending action
- `POST /v1/approvals/:id/deny` - Deny pending action

## Security Model

**Zero-trust by default**: Every tool execution requires:
1. Agent installed
2. Capability granted
3. Policy check passed
4. User approval (if required)

All actions are:
- ✅ Validated
- 📝 Logged
- 🔄 Reversible (where possible)

## Development

```bash
# Run in watch mode
pnpm start:dev

# Run tests
pnpm test

# Format code
pnpm format

# Lint code
pnpm lint

# Open Prisma Studio
pnpm prisma:studio
```

## Deployment

See [Deployment Guide](./docs/deployment.md) for Docker and cloud deployment instructions.

## License

UNLICENSED - Proprietary METAOS LABS
