# 🚀 Quick Start Guide - Nexcart

## ⚠️ CORS Error Fix - Start Backend Server

The CORS errors you're seeing mean the **backend server is not running**. Follow these steps:

## Step 1: Start MongoDB

### Option A: Check if MongoDB is already running
```bash
# Check MongoDB status (macOS)
brew services list | grep mongodb

# If it shows "started", you're good to go!
```

### Option B: Start MongoDB
```bash
# macOS with Homebrew
brew services start mongodb-community

# Or start manually
mongod --config /usr/local/etc/mongod.conf
```

### Option C: Use MongoDB Atlas (Cloud - Recommended)
If you don't have MongoDB installed locally:

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a free cluster (M0)
4. Get connection string
5. Update `server/.env`:
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/nexcart
   ```

## Step 2: Start the Backend Server

Open a **NEW terminal** and run:

```bash
cd /Users/Jivithesh/Desktop/Nexcart

# Start both frontend and backend
npm run dev
```

**OR** start them separately:

```bash
# Terminal 1 - Backend
cd /Users/Jivithesh/Desktop/Nexcart
npm run server

# Terminal 2 - Frontend (already running)
# Keep your current terminal running
```

## Step 3: Verify Backend is Running

You should see:
```
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║   🚀 Nexcart Server Running                          ║
║                                                       ║
║   📍 Port: 5000                                      ║
║   🌍 Environment: development                        ║
║   🔗 API: http://localhost:5000                      ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
✅ MongoDB Connected: ...
```

## Step 4: Test the API

Open http://localhost:5000/api/health in your browser.

You should see:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "..."
}
```

## Step 5: Refresh Your Frontend

Once the backend is running, refresh your browser at http://localhost:5173

The CORS errors should be gone! ✅

---

## 🐛 Troubleshooting

### "MongoDB connection failed"

**Solution 1: Install MongoDB locally**
```bash
# macOS
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Solution 2: Use MongoDB Atlas (easier)**
- No installation needed
- Free tier available
- See "Option C" above

### "Port 5000 already in use"

```bash
# Find and kill the process
lsof -ti:5000 | xargs kill -9

# Or change port in server/.env
PORT=5001
```

### "Module not found"

```bash
# Reinstall dependencies
cd server
npm install
```

---

## ✅ Quick Checklist

- [ ] MongoDB is running (local or Atlas)
- [ ] Backend server is running on port 5000
- [ ] Frontend is running on port 5173
- [ ] No CORS errors in browser console
- [ ] Can access http://localhost:5000/api/health

---

## 🎯 What's Next?

Once everything is running:

1. **Create Admin User** (see GETTING_STARTED.md)
2. **Register as Buyer** - Test the new landing page!
3. **Register as Seller** - Requires admin approval
4. **Add Categories** - Login as admin
5. **Add Products** - Login as approved seller
6. **Make Purchase** - Test the full flow

---

## 📚 Need More Help?

- **Setup Guide**: See `GETTING_STARTED.md`
- **Full Documentation**: See `README.md`
- **Deployment**: See `DEPLOYMENT_GUIDE.md`

---

**The landing page is ready! Just start the backend server and you're good to go! 🚀**
