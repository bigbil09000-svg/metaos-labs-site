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
  "backendUrl": "http://localhost:4000",
  "agents": []
}
```

### Run an agent with an intent

```bash
metaos agent run travel --intent notes.write "Trip to Paris"
```

This will:
1. Call the backend Tool Gateway at `/v1/tools/call`
2. Execute the `storage.write` tool
3. Display the result

## Configuration

Edit `metaos.json` to point to your backend:

```json
{
  "backendUrl": "https://metaos-backend.onrender.com",
  "agents": []
}
```

## Development

The CLI currently supports:
- `storage.write` tool for writing notes
- More tools coming soon!

## Testing with Local Backend

1. Start your NestJS backend: `cd backend && npm run start:dev`
2. Init CLI: `metaos init`
3. Run agent: `metaos agent run travel --intent notes.write "Hello backend"`
