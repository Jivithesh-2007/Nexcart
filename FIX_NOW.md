# 🔧 FIX: Backend Server Not Starting

## The Problem

Your backend server is crashing. The frontend (port 5173) is running, but the backend (port 5001) is not.

---

## ✅ Quick Fix (Try This First)

### Option 1: Check Terminal Output

Look at your terminal where you ran `npm run dev`. You should see error messages. Common issues:

1. **MongoDB connection error** - See fix below
2. **Missing environment variables** - Check `.env` file
3. **Module errors** - Reinstall dependencies

### Option 2: Run Backend Separately

Open a **NEW terminal** and run:

```bash
cd /Users/Jivithesh/Desktop/Nexcart/server

# Check environment file
cat .env

# Start server directly
npm run dev
```

Watch for error messages and share them if needed.

---

## 🔍 Common Issues & Fixes

### Issue 1: MongoDB Connection String

**Error:** `MongooseServerSelectionError`

**Fix:** Update `server/.env`:

```env
# For local MongoDB (default)
MONGO_URI=mongodb://127.0.0.1:27017/nexcart

# OR for MongoDB Atlas (cloud)
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/nexcart
```

### Issue 2: Missing Environment Variables

**Error:** `undefined` or `Cannot read property`

**Fix:** Ensure `server/.env` has ALL these variables:

```env
PORT=5001
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/nexcart
JWT_ACCESS_SECRET=nexcart_access_secret_key_change_this_in_production_min_32_chars
JWT_REFRESH_SECRET=nexcart_refresh_secret_key_change_this_in_production_min_32_chars
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
CLIENT_URL=http://localhost:5173
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_specific_password
```

### Issue 3: Module Not Found

**Error:** `Cannot find module 'express'`

**Fix:**

```bash
cd /Users/Jivithesh/Desktop/Nexcart/server
rm -rf node_modules package-lock.json
npm install
```

---

## 🧪 Test the Backend

### Test 1: Simple Server

```bash
cd /Users/Jivithesh/Desktop/Nexcart
node test-server.js
```

If this works, open: http://localhost:5001/api/health

### Test 2: MongoDB Connection

```bash
mongosh --eval "db.adminCommand('ping')"
```

Should return: `{ ok: 1 }`

### Test 3: Environment Variables

```bash
cd /Users/Jivithesh/Desktop/Nexcart/server
node -e "require('dotenv').config(); console.log('PORT:', process.env.PORT)"
```

Should print: `PORT: 5001`

---

## 🚀 Step-by-Step Restart

### 1. Stop Everything

```bash
# Kill all node processes
pkill -f node

# Wait
sleep 2
```

### 2. Check MongoDB

```bash
# Check if running
brew services list | grep mongodb

# If not running, start it
brew services start mongodb-community
```

### 3. Verify Environment Files

```bash
# Check server .env exists
ls -la /Users/Jivithesh/Desktop/Nexcart/server/.env

# Check client .env exists
ls -la /Users/Jivithesh/Desktop/Nexcart/client/.env
```

### 4. Start Backend Only (Debug Mode)

```bash
cd /Users/Jivithesh/Desktop/Nexcart/server
npm run dev
```

**Watch the output carefully!** Look for:
- ✅ "MongoDB Connected" - Good!
- ✅ "Nexcart Server Running" - Good!
- ❌ Any error messages - Share these!

### 5. Test Backend

Open new terminal:

```bash
curl http://localhost:5001/api/health
```

Should return:
```json
{"success":true,"message":"Server is running"}
```

### 6. Start Frontend

If backend works, open another terminal:

```bash
cd /Users/Jivithesh/Desktop/Nexcart/client
npm run dev
```

---

## 🆘 Still Not Working?

### Get Detailed Error Info

Run this and share the output:

```bash
cd /Users/Jivithesh/Desktop/Nexcart/server
NODE_ENV=development node server.js 2>&1 | tee server-error.log
```

This will show all errors and save them to `server-error.log`.

### Check These Files

1. **server/.env** - All variables set?
2. **server/server.js** - File exists?
3. **server/package.json** - Dependencies listed?
4. **server/node_modules/** - Folder exists?

### Nuclear Option (Fresh Start)

```bash
cd /Users/Jivithesh/Desktop/Nexcart

# Kill everything
pkill -f node

# Clean everything
rm -rf node_modules server/node_modules client/node_modules
rm -rf package-lock.json server/package-lock.json client/package-lock.json

# Reinstall
npm install
cd server && npm install
cd ../client && npm install
cd ..

# Try again
npm run dev
```

---

## 📋 Checklist Before Starting

- [ ] MongoDB is running
- [ ] `server/.env` file exists
- [ ] `client/.env` file exists
- [ ] All dependencies installed
- [ ] No other process on port 5001
- [ ] No other process on port 5173

---

## 🎯 Expected Output

When everything works, you should see:

**Terminal:**
```
╔═══════════════════════════════════════════════════════╗
║   🚀 Nexcart Server Running                          ║
║   📍 Port: 5001                                      ║
║   🌍 Environment: development                        ║
║   🔗 API: http://localhost:5001                      ║
╚═══════════════════════════════════════════════════════╝
✅ MongoDB Connected: 127.0.0.1

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

**Browser (http://localhost:5173):**
- Landing page loads
- No errors in console
- Can click buttons

**API Test (http://localhost:5001/api/health):**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-..."
}
```

---

## 💡 Pro Tips

1. **Always check terminal output** - Errors are usually clear
2. **Run backend separately first** - Easier to debug
3. **Test MongoDB connection** - Common issue
4. **Check .env files** - Missing variables cause crashes
5. **Use test-server.js** - Minimal test case

---

## 📞 What to Share If Still Stuck

1. Terminal output from `npm run dev`
2. Contents of `server/.env` (hide sensitive data)
3. Output of `mongosh --eval "db.adminCommand('ping')"`
4. Output of `curl http://localhost:5001/api/health`
5. Any error messages from browser console

---

**Most likely issue: MongoDB connection string. Try changing `localhost` to `127.0.0.1` in server/.env!**
