# Deployment Guide

## Backend Deployment (Render.com)

### Environment Variables Required

**CRITICAL**: Set these in Render Dashboard → Environment:

```bash
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require
JWT_SECRET=your-secret-key-here
NODE_ENV=production
PORT=3001
```

### Getting DATABASE_URL from Render

1. Go to Render Dashboard
2. Navigate to your PostgreSQL database
3. Click "Connect" → "External Connection"
4. Copy the **External Database URL**
5. Paste it as `DATABASE_URL` environment variable in your web service

### Build Command
```bash
cd backend && pnpm install && npx prisma generate && pnpm run build
```

### Start Command
```bash
cd backend && npx prisma migrate deploy && pnpm run start:prod
```

### Troubleshooting

**"Internal server error" on signup/login:**
- Check DATABASE_URL is set correctly
- Verify database is accessible
- Test health endpoint: `curl https://your-backend.onrender.com/v1/health`
- Check Render logs for Prisma errors

**Database connection errors:**
- Ensure DATABASE_URL includes `?sslmode=require`
- Verify database is in same region (or has external access enabled)
- Check if database is active (Render free tier databases spin down)

## Frontend Deployment (Vercel)

### Environment Variables Required

```bash
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/v1
```

### Build Settings
- Framework Preset: Next.js
- Build Command: `npm run build`
- Output Directory: `.next`
- Install Command: `npm install`

### Custom Domain
1. Add domain in Vercel project settings
2. Update DNS records as shown
3. Wait for SSL certificate provisioning

## Post-Deployment Checklist

- [ ] Backend health check returns "ok": `/v1/health`
- [ ] Database health shows "connected"
- [ ] Can create new user via `/v1/auth/signup`
- [ ] Can login via `/v1/auth/login`
- [ ] Frontend can connect to backend
- [ ] CORS allows frontend domain

## Database Migrations

When you update the Prisma schema:

```bash
# Create migration
cd backend
npx prisma migrate dev --name description_of_changes

# Deploy to production (automatic in start command)
npx prisma migrate deploy
```

## Monitoring

- Backend logs: Render Dashboard → Logs
- Frontend logs: Vercel Dashboard → Deployments → Logs
- Database metrics: Render Dashboard → PostgreSQL → Metrics
