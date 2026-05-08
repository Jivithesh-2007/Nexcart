# 🔧 Troubleshooting Guide - Nexcart

## ⚠️ Current Issue: Port 5000 Already in Use

### Quick Fix

Run these commands in your terminal:

```bash
# Kill all node processes
pkill -f node

# Wait a moment
sleep 2

# Start the server
cd /Users/Jivithesh/Desktop/Nexcart
npm run server
```

### Alternative: Use a Different Port

If port 5000 is persistently occupied:

1. **Update server/.env**:
   ```env
   PORT=5001
   ```

2. **Update client/.env**:
   ```env
   VITE_API_URL=http://localhost:5001/api
   VITE_SOCKET_URL=http://localhost:5001
   ```

3. **Restart both servers**:
   ```bash
   # Kill all
   pkill -f node
   
   # Start again
   npm run dev
   ```

---

## 🐛 Common Issues & Solutions

### 1. CORS Errors

**Error:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Cause:** Backend server is not running

**Solution:**
```bash
# Check if server is running
curl http://localhost:5000/api/health

# If not, start it
npm run server
```

### 2. MongoDB Connection Failed

**Error:**
```
MongoServerError: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution A: Start Local MongoDB**
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

**Solution B: Use MongoDB Atlas (Recommended)**
1. Go to https://mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update `server/.env`:
   ```env
   MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/nexcart
   ```

### 3. Module Not Found

**Error:**
```
Error: Cannot find module 'express'
```

**Solution:**
```bash
# Reinstall dependencies
cd server
rm -rf node_modules package-lock.json
npm install

cd ../client
rm -rf node_modules package-lock.json
npm install
```

### 4. Port Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:**
```bash
# Find and kill the process
lsof -ti:5000 | xargs kill -9

# Or kill all node processes
pkill -f node

# Or use a different port (see above)
```

### 5. Cloudinary Upload Failed

**Error:**
```
Cloudinary upload failed
```

**Solution:**
1. Sign up at https://cloudinary.com
2. Get credentials from dashboard
3. Update `server/.env`:
   ```env
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

### 6. Stripe Payment Failed

**Error:**
```
Invalid API Key
```

**Solution:**
1. Get test keys from https://stripe.com
2. Update `server/.env`:
   ```env
   STRIPE_SECRET_KEY=sk_test_...
   ```
3. Update `client/.env`:
   ```env
   VITE_STRIPE_PUBLIC_KEY=pk_test_...
   ```

### 7. Email Not Sending

**Error:**
```
Invalid login: 535-5.7.8 Username and Password not accepted
```

**Solution:**
1. Enable 2FA on Gmail
2. Generate App Password
3. Update `server/.env`:
   ```env
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_16_char_app_password
   ```

**Note:** Email is optional - app works without it

### 8. Frontend Build Errors

**Error:**
```
Module not found: Can't resolve 'react-icons'
```

**Solution:**
```bash
cd client
npm install react-icons recharts react-hot-toast
```

### 9. JWT Token Expired

**Error:**
```
Token expired, please refresh
```

**Solution:**
- This is normal behavior
- Frontend automatically refreshes tokens
- If persists, clear browser localStorage and login again

### 10. Socket.io Not Connecting

**Error:**
```
WebSocket connection failed
```

**Solution:**
1. Verify backend is running
2. Check `VITE_SOCKET_URL` in `client/.env`
3. Ensure no firewall blocking WebSocket connections

---

## 🔍 Debugging Steps

### Check Backend Status

```bash
# Test API health
curl http://localhost:5000/api/health

# Should return:
# {"success":true,"message":"Server is running"}
```

### Check Frontend Status

```bash
# Frontend should be on
http://localhost:5173

# Check browser console for errors
```

### Check MongoDB Status

```bash
# macOS
brew services list | grep mongodb

# Should show "started"
```

### Check Environment Variables

```bash
# Server
cat server/.env | grep -v "^#" | grep -v "^$"

# Client
cat client/.env | grep -v "^#" | grep -v "^$"
```

### Check Logs

```bash
# Server logs (if running with npm run server)
# Check terminal output

# Or check nodemon logs
tail -f server/logs/*.log  # if logging to file
```

---

## 🚀 Fresh Start (Nuclear Option)

If nothing works, start fresh:

```bash
# 1. Kill all processes
pkill -f node

# 2. Clean everything
cd /Users/Jivithesh/Desktop/Nexcart
rm -rf node_modules client/node_modules server/node_modules
rm -rf package-lock.json client/package-lock.json server/package-lock.json

# 3. Reinstall
npm install
cd server && npm install
cd ../client && npm install
cd ..

# 4. Verify environment files exist
ls -la server/.env client/.env

# 5. Start fresh
npm run dev
```

---

## 📋 Pre-flight Checklist

Before starting the app, verify:

- [ ] MongoDB is running (local or Atlas)
- [ ] `server/.env` exists with all variables
- [ ] `client/.env` exists with all variables
- [ ] Port 5000 is free
- [ ] Port 5173 is free
- [ ] All dependencies installed
- [ ] No other node processes running

---

## 🆘 Still Having Issues?

### Check These Files:

1. **server/.env** - All environment variables set?
2. **client/.env** - API URL correct?
3. **server/server.js** - Server starting correctly?
4. **client/src/api/axiosInstance.js** - API URL matches?

### Get Help:

1. Check browser console (F12)
2. Check terminal output
3. Check MongoDB logs
4. Review error messages carefully

### Common Mistakes:

- ❌ Forgot to start MongoDB
- ❌ Wrong MongoDB connection string
- ❌ Missing environment variables
- ❌ Port already in use
- ❌ Dependencies not installed
- ❌ Wrong API URL in client

---

## ✅ Success Indicators

You'll know everything is working when:

1. **Backend Terminal Shows:**
   ```
   ╔═══════════════════════════════════════════════════════╗
   ║   🚀 Nexcart Server Running                          ║
   ║   📍 Port: 5000                                      ║
   ╚═══════════════════════════════════════════════════════╝
   ✅ MongoDB Connected
   ```

2. **Frontend Shows:**
   - Landing page loads
   - No CORS errors in console
   - Can navigate to /products
   - Can register/login

3. **API Test Works:**
   ```bash
   curl http://localhost:5000/api/health
   # Returns: {"success":true,"message":"Server is running"}
   ```

---

**Need more help? Check START_HERE.md for step-by-step instructions!**
