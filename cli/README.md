# METAOS CLI

Command-line interface for METAOS agent development and testing.

## Installation

```bash
cd cli
npm link
```

## Usage

### Initialize a project

```bash
metaos init
```

This creates a `metaos.json` file:

```json
{
  "backendUrl": "http://localhost:3001",
  "authToken": null,
  "agents": []
}
```

### Add your JWT token

Get your token from the dashboard at `http://localhost:3000/login`, then add it to `metaos.json`:

```json
{
  "backendUrl": "http://localhost:3001",
  "authToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "agents": []
}
```

### Run an agent with an intent

```bash
metaos agent run travel --intent notes.write "Trip to Paris"
```

This will:
1. Call the backend Tool Gateway at `/v1/tools/call` with your JWT token
2. Execute the `storage.write` tool (if capabilities are granted)
3. Display the result

## Configuration

Edit `metaos.json` to point to your backend:

```json
{
  "backendUrl": "https://metaos-labs-site-v605.onrender.com/v1",
  "authToken": "your-jwt-token-from-login",
  "agents": []
}
```

## Authentication

The CLI uses JWT tokens for authentication. Before using agent commands:

1. Sign up at the backend: `POST /v1/auth/signup`
2. Get your token from the response
3. Add it to `metaos.json` as `authToken`

All API calls will include `Authorization: Bearer <token>` header.

## Development

The CLI currently supports:
- `storage.write` tool for writing notes
- More tools coming soon!

## Testing with Local Backend

1. Start your NestJS backend: `cd backend && npm run start:dev`
2. Init CLI: `metaos init`
3. Run agent: `metaos agent run travel --intent notes.write "Hello backend"`
