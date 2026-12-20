# 🚀 METAOS - Production Deployment Checklist

## ✅ Pre-Deployment

### Backend
- [ ] Environment variables configured
- [ ] JWT_SECRET generated (`openssl rand -base64 32`)
- [ ] Database URL set (Supabase/PostgreSQL)
- [ ] CORS_ORIGIN set to frontend domain
- [ ] Prisma migrations ready
- [ ] Code pushed to GitHub

### Frontend
- [ ] NEXT_PUBLIC_API_URL set
- [ ] Build succeeds locally (`npm run build`)
- [ ] No TypeScript errors
- [ ] Code pushed to GitHub

---

## 🎯 Backend Deployment (Render.com)

### Step 1: Create Database
1. Go to [dashboard.render.com](https://dashboard.render.com)
2. **New** → **PostgreSQL**
3. Name: `metaos-db`
4. Region: **Oregon (US West)**
5. Plan: **Free** (for testing) or **Starter**
6. **Create Database**
7. ✅ Copy **Internal Database URL**

### Step 2: Deploy Backend
1. **New** → **Web Service**
2. **Connect GitHub repository**
3. Select your repo
4. Configure:
   - **Name**: `metaos-backend`
   - **Region**: Oregon (same as DB)
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Environment**: `Docker`
   - **Instance Type**: Starter ($7/month)

### Step 3: Environment Variables
Click **Environment** tab and add:

```
NODE_ENV=production
PORT=3001
DATABASE_URL=[paste Internal Database URL]
JWT_SECRET=[paste from: openssl rand -base64 32]
CORS_ORIGIN=https://metaoslabs.com
```

### Step 4: Deploy
1. **Create Web Service**
2. Wait 5-10 minutes for build
3. ✅ Note your backend URL: `https://metaos-labs-site-v605.onrender.com`

### Step 5: Run Migrations
In Render dashboard → **Shell** tab:
```bash
npx prisma migrate deploy
```

---

## 🌐 Frontend Deployment (Vercel)

### Step 1: Install Vercel CLI
```bash
npm i -g vercel
```

### Step 2: Deploy
```bash
# From workspace root
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name: metaos-labs-site
# - Directory: ./ 
# - Override settings? No
```

### Step 3: Set Environment Variable
```bash
vercel env add NEXT_PUBLIC_API_URL production
# Enter: https://metaos-labs-site-v605.onrender.com/v1
```

### Step 4: Deploy to Production
```bash
vercel --prod
```

✅ Your site is live!

---

## 🔍 Post-Deployment Testing

### Test Backend
```bash
# Health check
curl https://metaos-labs-site-v605.onrender.com/v1/agents

# Should return [] (empty array)
```

### Test Frontend
1. Visit your Vercel URL
2. Click "Login"
3. Create account
4. Check network tab - API calls should succeed
5. Test agent installation

### Test Full Flow
```bash
# Create user
curl -X POST https://metaos-labs-site-v605.onrender.com/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@metaoslabs.com",
    "password": "password123",
    "name": "Test User"
  }'

# Save token from response

# Publish test agent
curl -X POST https://metaos-labs-site-v605.onrender.com/v1/agents \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "com.metaoslabs.test",
    "name": "Test Agent",
    "version": "0.1.0",
    "capabilities": ["calendar.read"]
  }'
```

---

## 🛡️ Security Checklist

- [ ] JWT_SECRET is strong (32+ characters)
- [ ] Database password is strong
- [ ] CORS_ORIGIN matches your domain exactly
- [ ] No secrets committed to git
- [ ] .env files in .gitignore
- [ ] HTTPS enabled (automatic on Render/Vercel)

---

## 📊 Monitoring

### Render Dashboard
- **Logs**: View backend logs
- **Metrics**: CPU, memory, requests
- **Database**: Connection count, storage

### Vercel Dashboard
- **Analytics**: Page views, performance
- **Logs**: Function logs
- **Deployments**: Build history

---

## 🔄 CI/CD Setup (Optional)

### Auto-Deploy on Push
Both Render and Vercel auto-deploy when you push to `main`:

```bash
git add .
git commit -m "Update feature"
git push origin main

# Backend: Auto-deploys on Render
# Frontend: Auto-deploys on Vercel
```

---

## 📈 Scaling Plan

### When to Scale

**Backend:**
- Response time > 1 second
- CPU > 80%
- Memory > 80%
- Database connections maxed

**Action:** Upgrade Render instance

**Database:**
- Connection pool exhausted
- Query time > 100ms
- Storage > 80%

**Action:** Upgrade PostgreSQL plan or migrate to dedicated instance

---

## 🆘 Troubleshooting

### Backend Won't Start
```bash
# Check logs in Render dashboard
# Common issues:
# - DATABASE_URL incorrect
# - Prisma migrations not run
# - Missing environment variables
```

### Frontend Can't Connect
```bash
# Check browser console
# Common issues:
# - NEXT_PUBLIC_API_URL incorrect
# - CORS not configured properly
# - Backend not deployed
```

### Database Connection Failed
```bash
# Verify DATABASE_URL in Render dashboard
# Check database status in Render
# Ensure IP whitelist allows Render (usually automatic)
```

---

## 🎉 Launch Checklist

- [ ] Backend deployed and healthy
- [ ] Frontend deployed and accessible
- [ ] Database connected
- [ ] Auth flow works (signup/login)
- [ ] Agent flow works (install/grant)
- [ ] Tool calls work
- [ ] Approvals work
- [ ] Custom domain configured (optional)
- [ ] SSL certificate active (automatic)
- [ ] Error tracking set up (optional: Sentry)
- [ ] Analytics configured (optional: Posthog)

---

## 🔗 Your Production URLs

**Frontend:** https://metaoslabs.com (or Vercel URL)  
**Backend API:** https://metaos-labs-site-v605.onrender.com/v1  
**Database:** (Internal to Render)

---

## 📞 Support Resources

- **Render Docs:** https://render.com/docs
- **Vercel Docs:** https://vercel.com/docs
- **Prisma Docs:** https://www.prisma.io/docs
- **NestJS Docs:** https://docs.nestjs.com

---

## 🚀 You're Live!

Your METAOS platform is now running in production:
- ✅ Users can sign up
- ✅ Agents can be installed
- ✅ Tools can be executed
- ✅ Approvals flow works
- ✅ Complete audit trail
- ✅ Zero-trust security

**Time to ship! 🎉**
