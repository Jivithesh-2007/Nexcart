# Nexcart Deployment Guide - Vercel & Production

## 🚀 Deployment Architecture

### Recommended Setup:
- **Frontend**: Vercel (React app)
- **Backend**: Railway, Render, or Heroku (Node.js API)
- **Database**: MongoDB Atlas (Cloud)
- **Storage**: Cloudinary (Images)
- **Payments**: Stripe

## 📦 Part 1: Backend Deployment (Railway/Render)

### Option A: Deploy to Railway (Recommended)

#### 1. Prepare Backend for Deployment

Create `server/vercel.json` (if using Vercel for backend):
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "server.js"
    }
  ]
}
```

**Note:** Vercel has limitations with WebSockets (Socket.io). **Railway or Render is recommended for the backend.**

#### 2. Deploy to Railway

1. **Sign up at Railway.app**
   - Go to https://railway.app/
   - Sign up with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your repository
   - Select the `server` directory

3. **Set Environment Variables**
   Go to Variables tab and add:

   ```env
   NODE_ENV=production
   PORT=5000
   
   # MongoDB Atlas (see Part 3)
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/nexcart?retryWrites=true&w=majority
   
   # JWT Secrets (generate new strong secrets)
   JWT_ACCESS_SECRET=your_production_access_secret_min_32_chars_random_string
   JWT_REFRESH_SECRET=your_production_refresh_secret_min_32_chars_random_string
   
   # Cloudinary
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   
   # Stripe
   STRIPE_SECRET_KEY=sk_live_your_live_key_or_sk_test_for_testing
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
   
   # Client URL (will be your Vercel URL)
   CLIENT_URL=https://your-app.vercel.app
   
   # Email
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_specific_password
   ```

4. **Deploy**
   - Railway will auto-deploy
   - Get your backend URL: `https://your-app.up.railway.app`

#### Option B: Deploy to Render

1. **Sign up at Render.com**
2. **New Web Service**
   - Connect GitHub repo
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`
3. **Add Environment Variables** (same as Railway)
4. **Deploy** - Get URL: `https://your-app.onrender.com`

## 🌐 Part 2: Frontend Deployment (Vercel)

### 1. Update Frontend Environment Variables

Update `client/.env.production`:
```env
# Replace with your actual backend URL from Railway/Render
VITE_API_URL=https://your-backend.up.railway.app/api

# Your Stripe public key
VITE_STRIPE_PUBLIC_KEY=pk_live_your_live_key_or_pk_test_for_testing

# Backend URL for Socket.io
VITE_SOCKET_URL=https://your-backend.up.railway.app
```

### 2. Deploy to Vercel

#### Method 1: Vercel CLI (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to client directory
cd client

# Login to Vercel
vercel login

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? nexcart
# - Directory? ./
# - Override settings? No

# Deploy to production
vercel --prod
```

#### Method 2: Vercel Dashboard

1. **Go to Vercel.com**
   - Sign up/Login with GitHub

2. **Import Project**
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Framework Preset: Vite
   - Root Directory: `client`

3. **Configure Build Settings**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Add Environment Variables**
   - Go to Settings → Environment Variables
   - Add the variables from `.env.production` above

5. **Deploy**
   - Click "Deploy"
   - Get your URL: `https://your-app.vercel.app`

### 3. Update Backend CORS

After deploying frontend, update `CLIENT_URL` in your backend environment:

**Railway/Render:**
```env
CLIENT_URL=https://your-app.vercel.app
```

This allows CORS requests from your Vercel frontend.

## 🗄️ Part 3: MongoDB Atlas Setup

### 1. Create MongoDB Atlas Cluster

1. **Sign up at MongoDB Atlas**
   - Go to https://www.mongodb.com/cloud/atlas
   - Create free account

2. **Create Cluster**
   - Choose FREE tier (M0)
   - Select region closest to your backend
   - Cluster name: nexcart

3. **Create Database User**
   - Database Access → Add New User
   - Username: nexcart_user
   - Password: Generate secure password
   - Role: Read and write to any database

4. **Whitelist IP Addresses**
   - Network Access → Add IP Address
   - **Allow Access from Anywhere**: `0.0.0.0/0`
   - (Required for Railway/Render/Vercel)

5. **Get Connection String**
   - Clusters → Connect → Connect your application
   - Copy connection string:
   ```
   mongodb+srv://nexcart_user:<password>@cluster.mongodb.net/nexcart?retryWrites=true&w=majority
   ```
   - Replace `<password>` with your actual password
   - Replace `nexcart` with your database name

6. **Update Backend Environment**
   ```env
   MONGO_URI=mongodb+srv://nexcart_user:your_password@cluster.mongodb.net/nexcart?retryWrites=true&w=majority
   ```

## 🔐 Part 4: Security & Production Settings

### 1. Generate Strong JWT Secrets

```bash
# Generate random secrets (32+ characters)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Run this twice to get two different secrets for:
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`

### 2. Stripe Production Keys

1. **Switch to Live Mode** in Stripe Dashboard
2. **Get Live API Keys**:
   - Secret Key: `sk_live_...`
   - Public Key: `pk_live_...`
3. **Update Environment Variables**:
   - Backend: `STRIPE_SECRET_KEY=sk_live_...`
   - Frontend: `VITE_STRIPE_PUBLIC_KEY=pk_live_...`

### 3. Configure Stripe Webhooks

1. **Stripe Dashboard** → Developers → Webhooks
2. **Add Endpoint**:
   - URL: `https://your-backend.up.railway.app/api/orders/webhook`
   - Events: Select `payment_intent.succeeded`
3. **Get Webhook Secret**: `whsec_...`
4. **Update Backend**:
   ```env
   STRIPE_WEBHOOK_SECRET=whsec_your_production_webhook_secret
   ```

## 📋 Complete Environment Variables Checklist

### Backend (Railway/Render)
```env
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/nexcart
JWT_ACCESS_SECRET=<64-char-random-string>
JWT_REFRESH_SECRET=<64-char-random-string>
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
STRIPE_SECRET_KEY=sk_live_or_sk_test
STRIPE_WEBHOOK_SECRET=whsec_your_secret
CLIENT_URL=https://your-app.vercel.app
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

### Frontend (Vercel)
```env
VITE_API_URL=https://your-backend.up.railway.app/api
VITE_STRIPE_PUBLIC_KEY=pk_live_or_pk_test
VITE_SOCKET_URL=https://your-backend.up.railway.app
```

## 🧪 Testing Production Deployment

### 1. Test Backend API
```bash
curl https://your-backend.up.railway.app/api/health
```

Should return:
```json
{
  "success": true,
  "message": "Server is running"
}
```

### 2. Test Frontend
- Visit: `https://your-app.vercel.app`
- Register as buyer
- Check browser console for errors
- Test API calls

### 3. Test Full Flow
1. Register as buyer ✓
2. Register as seller ✓
3. Login as admin ✓
4. Approve seller ✓
5. Add product (test image upload) ✓
6. Make purchase (test Stripe) ✓
7. Check real-time updates ✓

## 🔄 Continuous Deployment

### Auto-Deploy on Git Push

**Vercel (Frontend):**
- Automatically deploys on push to `main` branch
- Preview deployments for pull requests

**Railway (Backend):**
- Automatically deploys on push to `main` branch
- Can configure different branches

## 🐛 Troubleshooting Production Issues

### CORS Errors
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:**
- Verify `CLIENT_URL` in backend matches your Vercel URL exactly
- Check CORS configuration in `server/server.js`

### MongoDB Connection Failed
```
MongoServerError: bad auth
```
**Solution:**
- Verify MongoDB Atlas credentials
- Check IP whitelist (use 0.0.0.0/0)
- Ensure connection string format is correct

### Stripe Webhook Errors
```
Webhook signature verification failed
```
**Solution:**
- Verify `STRIPE_WEBHOOK_SECRET` matches Stripe dashboard
- Check webhook URL is correct
- Ensure endpoint is publicly accessible

### Socket.io Not Connecting
```
WebSocket connection failed
```
**Solution:**
- Verify `VITE_SOCKET_URL` points to backend
- Check if Railway/Render supports WebSockets (they do)
- Vercel Serverless doesn't support WebSockets well

### Images Not Uploading
```
Cloudinary upload failed
```
**Solution:**
- Verify Cloudinary credentials
- Check API key permissions
- Ensure upload preset is configured

## 📊 Monitoring & Logs

### Railway
- Dashboard → Deployments → View Logs
- Real-time log streaming

### Render
- Dashboard → Logs tab
- Download logs for debugging

### Vercel
- Dashboard → Deployments → Function Logs
- Real-time function execution logs

## 💰 Cost Estimates (Free Tiers)

- **Vercel**: Free (Hobby plan)
- **Railway**: $5/month credit (free tier)
- **MongoDB Atlas**: Free (M0 cluster)
- **Cloudinary**: Free (25 credits/month)
- **Stripe**: Free (pay per transaction)

**Total**: $0-5/month for small-scale deployment

## 🚀 Quick Deployment Checklist

- [ ] Create MongoDB Atlas cluster
- [ ] Get connection string
- [ ] Deploy backend to Railway/Render
- [ ] Set all backend environment variables
- [ ] Get backend URL
- [ ] Update frontend environment variables
- [ ] Deploy frontend to Vercel
- [ ] Update backend CLIENT_URL with Vercel URL
- [ ] Configure Stripe webhooks
- [ ] Test complete user flow
- [ ] Create admin user in production database
- [ ] Monitor logs for errors

## 📝 Post-Deployment Tasks

1. **Create Admin User** in production MongoDB
2. **Create Categories** via admin panel
3. **Test all features** thoroughly
4. **Set up monitoring** (optional: Sentry, LogRocket)
5. **Configure custom domain** (optional)
6. **Enable analytics** (optional: Google Analytics)

---

**Your Nexcart marketplace is now live! 🎉**

Need help? Check the logs in Railway/Render/Vercel dashboards.
