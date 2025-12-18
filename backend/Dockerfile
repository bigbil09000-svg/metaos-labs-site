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

# Install OpenSSL compatibility for Prisma
RUN apk add --no-cache openssl1.1-compat

# Install pnpm (no longer need build tools for bcryptjs)
RUN npm install -g pnpm

# Copy package files and prisma schema
COPY package.json pnpm-lock.yaml* ./
COPY prisma ./prisma
COPY .npmrc ./

# Install production dependencies
RUN pnpm install --prod --frozen-lockfile

# Generate Prisma client in production (pin to v5.22.0 to match lockfile)
RUN npx prisma@5.22.0 generate

# Copy built application from builder
COPY --from=builder /app/dist ./dist

# Expose port
EXPOSE 3001

# Start application
CMD ["node", "dist/main.js"]
