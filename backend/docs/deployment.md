# METAOS Backend Deployment Guide

## Prerequisites

- Docker & Docker Compose
- PostgreSQL database (Supabase recommended)
- Domain with SSL certificate (for production)

---

## Local Development with Docker

```bash
# 1. Create .env file
cp .env.example .env

# 2. Start services
docker-compose up -d

# 3. View logs
docker-compose logs -f backend

# 4. Stop services
docker-compose down
```

---

## Production Deployment Options

### Option 1: Render.com (Recommended for MVP)

**Step 1: Create PostgreSQL Database**
1. Go to Render Dashboard → New → PostgreSQL
2. Name: `metaos-db`
3. Copy the **Internal Database URL**

**Step 2: Create Web Service**
1. Go to Render Dashboard → New → Web Service
2. Connect your GitHub repository
3. Configure:
   - **Name**: `metaos-backend`
   - **Region**: Choose closest to users
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Environment**: `Docker`
   - **Instance Type**: Starter ($7/month)

**Step 3: Add Environment Variables**
```
NODE_ENV=production
PORT=3001
DATABASE_URL=[paste Internal Database URL]
JWT_SECRET=[generate with: openssl rand -base64 32]
CORS_ORIGIN=https://your-frontend.com
```

**Step 4: Deploy**
- Click "Create Web Service"
- Wait for build (5-10 minutes)
- Your API will be live at `https://metaos-labs-site-v605.onrender.com`

---

### Option 2: Fly.io (Best for Global Scale)

```bash
# Install Fly CLI
curl -L https://fly.io/install.sh | sh

# Login
fly auth login

# Create app
fly launch --name metaos-backend --region sea

# Set secrets
fly secrets set \
  JWT_SECRET=$(openssl rand -base64 32) \
  CORS_ORIGIN=https://your-frontend.com

# Create PostgreSQL
fly postgres create --name metaos-db

# Attach database
fly postgres attach metaos-db

# Deploy
fly deploy

# View logs
fly logs
```

---

### Option 3: Railway (Easiest Setup)

1. Go to [railway.app](https://railway.app)
2. Click "New Project"
3. Choose "Deploy from GitHub repo"
4. Select your repository
5. Railway auto-detects Dockerfile
6. Add environment variables in Settings
7. Deploy ✅

---

### Option 4: Self-Hosted VPS (DigitalOcean/AWS)

```bash
# SSH into your server
ssh root@your-server-ip

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Clone repository
git clone https://github.com/yourusername/metaos-backend.git
cd metaos-backend/backend

# Create production .env
cp .env.production .env
nano .env  # Fill in real values

# Start with Docker Compose
docker-compose -f docker-compose.yml up -d

# Set up Nginx reverse proxy
apt install nginx certbot python3-certbot-nginx

# Configure Nginx
cat > /etc/nginx/sites-available/metaos-backend <<EOF
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF

# Enable site
ln -s /etc/nginx/sites-available/metaos-backend /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx

# Get SSL certificate
certbot --nginx -d api.yourdomain.com
```

---

## Database Setup (Supabase)

**Recommended for production**

1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Go to Settings → Database
4. Copy **Connection String** (Transaction mode)
5. Use this as `DATABASE_URL` in your environment variables

**Benefits:**
- Automatic backups
- Row Level Security
- Real-time subscriptions
- Built-in auth (optional)
- Free tier available

---

## Post-Deployment Checklist

- [ ] Database migrations run successfully
- [ ] `/v1/auth/login` endpoint works
- [ ] `/v1/agents` endpoint returns data
- [ ] CORS allows your frontend domain
- [ ] SSL certificate is valid
- [ ] Rate limiting is configured
- [ ] Logs are being captured
- [ ] Monitoring is set up (optional: Sentry)
- [ ] Backup strategy in place

---

## Monitoring & Logs

### Render.com
```bash
# View logs in dashboard or CLI
render logs -a metaos-backend
```

### Fly.io
```bash
fly logs
fly status
```

### Docker (self-hosted)
```bash
docker-compose logs -f backend
```

---

## Scaling Considerations

**Horizontal Scaling:**
- Add more instances behind a load balancer
- Use Redis for session storage
- Implement distributed locking for approvals

**Database Scaling:**
- Connection pooling (PgBouncer)
- Read replicas for analytics
- Partitioning for audit logs

**Caching:**
- Redis for frequently accessed data
- CDN for static content
- API response caching

---

## Security Hardening

1. **Rate Limiting** (add to main.ts):
```typescript
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';

app.register(helmet);
app.register(rateLimit, {
  max: 100,
  timeWindow: '1 minute'
});
```

2. **Database Encryption:**
   - Enable SSL for database connections
   - Encrypt sensitive fields at rest

3. **Secrets Management:**
   - Use environment variables
   - Never commit secrets to git
   - Rotate JWT secrets regularly

---

## Troubleshooting

**Issue: Database connection fails**
```bash
# Check database is running
docker-compose ps

# Test connection
psql $DATABASE_URL

# Check firewall rules
```

**Issue: CORS errors**
```bash
# Verify CORS_ORIGIN matches frontend URL exactly
# Include protocol (https://)
# No trailing slash
```

**Issue: Migrations won't run**
```bash
# Reset database (development only!)
npx prisma migrate reset

# Force push schema
npx prisma db push --force-reset
```

---

## Next Steps

1. Set up CI/CD pipeline (GitHub Actions)
2. Add monitoring (Sentry, DataDog)
3. Implement backup strategy
4. Load testing (k6, Artillery)
5. Security audit

---

## Support

For production deployment support:
- Documentation: `/docs`
- Issues: GitHub Issues
- Email: support@metaoslabs.com
