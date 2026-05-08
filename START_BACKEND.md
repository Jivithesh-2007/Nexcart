# 🚀 Start Backend Server - Simple Instructions

## The Issue

Your frontend is running on port 5173, but the backend on port 5001 is not responding.

---

## ✅ Solution (3 Steps)

### Step 1: Stop Current Process

In your terminal where `npm run dev` is running, press:

```
Ctrl + C
```

Wait for it to stop completely.

### Step 2: Kill Any Remaining Processes

```bash
pkill -f node
sleep 2
```

### Step 3: Start Again

```bash
cd /Users/Jivithesh/Desktop/Nexcart
npm run dev
```

---

## 🔍 What to Look For

After running `npm run dev`, you should see:

```
╔═══════════════════════════════════════════════════════╗
║   🚀 Nexcart Server Running                          ║
║   📍 Port: 5001                                      ║
╚═══════════════════════════════════════════════════════╝
✅ MongoDB Connected: 127.0.0.1
```

**If you see this, you're good!** ✅

---

## ❌ If You See Errors

### Error: "EADDRINUSE"
**Meaning:** Port is still in use

**Fix:**
```bash
pkill -f node
sleep 3
npm run dev
```

### Error: "MongoServerSelectionError"
**Meaning:** Can't connect to MongoDB

**Fix:**
```bash
# Start MongoDB
brew services start mongodb-community

# Wait a moment
sleep 3

# Try again
npm run dev
```

### Error: "Cannot find module"
**Meaning:** Dependencies missing

**Fix:**
```bash
cd server
npm install
cd ..
npm run dev
```

---

## ✅ Test If It's Working

### Test 1: API Health Check

Open in browser: http://localhost:5001/api/health

Should see:
```json
{
  "success": true,
  "message": "Server is running"
}
```

### Test 2: Frontend

Open in browser: http://localhost:5173

Should see the landing page with NO errors in console (F12).

### Test 3: Registration

Try to register a new user. If it works, backend is running!

---

## 🎯 Quick Checklist

- [ ] Stopped old process (Ctrl+C)
- [ ] Killed remaining processes (`pkill -f node`)
- [ ] MongoDB is running (`brew services list | grep mongodb`)
- [ ] Started with `npm run dev`
- [ ] See "MongoDB Connected" message
- [ ] Can access http://localhost:5001/api/health
- [ ] Can access http://localhost:5173
- [ ] No errors in browser console

---

## 💡 Pro Tip

**Run backend separately for easier debugging:**

Terminal 1 (Backend):
```bash
cd /Users/Jivithesh/Desktop/Nexcart/server
npm run dev
```

Terminal 2 (Frontend):
```bash
cd /Users/Jivithesh/Desktop/Nexcart/client
npm run dev
```

This way you can see backend errors more clearly!

---

## 🆘 Still Not Working?

1. **Check FIX_NOW.md** - Detailed troubleshooting
2. **Check terminal output** - Look for error messages
3. **Check MongoDB** - Run `mongosh --eval "db.adminCommand('ping')"`
4. **Check .env file** - Run `cat server/.env`

---

## 📝 Summary

The most common fix is:

```bash
# Stop everything
pkill -f node

# Start MongoDB
brew services start mongodb-community

# Wait
sleep 3

# Start app
cd /Users/Jivithesh/Desktop/Nexcart
npm run dev
```

**Then open http://localhost:5173 and enjoy your landing page!** 🎉
