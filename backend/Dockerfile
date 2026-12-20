# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml* ./

# Install pnpm
RUN npm install -g pnpm

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Generate Prisma client
RUN pnpm prisma:generate

# Build application
RUN pnpm build

# Production stage
FROM node:20-alpine AS production

WORKDIR /app

# Install OpenSSL for Prisma
RUN apk add --no-cache openssl

# Install pnpm (no longer need build tools for bcryptjs), plus the Prisma CLI
# (pinned to v5.22.0 to match @prisma/client in the lockfile) for generate + migrate
RUN npm install -g pnpm prisma@5.22.0

# Copy package files and prisma schema
COPY package.json pnpm-lock.yaml* ./
COPY prisma ./prisma
COPY .npmrc ./

# Install production dependencies
RUN pnpm install --prod --frozen-lockfile

# Generate Prisma client in production
RUN prisma generate

# Copy built application from builder
COPY --from=builder /app/dist ./dist

# Expose port
EXPOSE 3001

# Apply pending database migrations (this creates the users table on a fresh
# database, which sign-up needs), then start the application
CMD ["sh", "-c", "prisma migrate deploy && node dist/main.js"]
