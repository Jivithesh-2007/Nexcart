# ⚡ Quick Start - Nexcart

## 🎯 Port Changed to 5001

**Port 5000 was in use, so we've switched to port 5001.**

---

## 🚀 Start the Application (3 Steps)

### Step 1: Kill Old Processes

```bash
pkill -f node
```

### Step 2: Start MongoDB (Choose One)

**Option A: Local MongoDB**
```bash
# macOS
brew services start mongodb-community

# Check if running
brew services list | grep mongodb
```

**Option B: MongoDB Atlas (Cloud - Easier)**
1. Go to https://mongodb.com/cloud/atlas
2. Create free account & cluster
3. Get connection string
4. Update `server/.env`:
   ```env
   MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/nexcart
   ```

### Step 3: Start Servers

**Option A: Use the start script**
```bash
cd /Users/Jivithesh/Desktop/Nexcart
./start.sh
```

**Option B: Manual start**
```bash
cd /Users/Jivithesh/Desktop/Nexcart
npm run dev
```

---

## ✅ Verify It's Working

### 1. Check Backend
Open: http://localhost:5001/api/health

Should see:
```json
{
  "success": true,
  "message": "Server is running"
}
```

### 2. Check Frontend
Open: http://localhost:5173

Should see the beautiful landing page! 🎉

### 3. Check Console
- **No CORS errors** ✅
- **No connection errors** ✅

---

## 🎨 What You'll See

### Landing Page Features:
- ✨ Animated hero section
- 📊 Platform statistics
- 🎯 Feature highlights
- 🛍️ Featured products
- 💼 Seller benefits
- ⭐ Customer testimonials
- 🚀 Call-to-action buttons

---

## 🧪 Test the Application

### 1. Register as Buyer
- Click "Register" or "Create Account"
- Fill in details
- Select "Buyer" role
- Submit

### 2. Browse Products
- Click "Start Shopping" or "Browse Products"
- Use filters and search
- View product details

### 3. Register as Seller
- Click "Become a Seller"
- Fill in business details
- Select "Seller" role
- Wait for admin approval

### 4. Create Admin (Required)
See `GETTING_STARTED.md` for admin creation script

---

## 🔧 Configuration Needed

### Required (for full functionality):

1. **MongoDB** ✅ (Already configured for localhost)
   - Or use Atlas (cloud)

2. **Cloudinary** (for image uploads)
   - Sign up: https://cloudinary.com
   - Update `server/.env`:
     ```env
     CLOUDINARY_CLOUD_NAME=your_cloud_name
     CLOUDINARY_API_KEY=your_api_key
     CLOUDINARY_API_SECRET=your_api_secret
     ```

3. **Stripe** (for payments)
   - Sign up: https://stripe.com
   - Get test keys
   - Update `server/.env`:
     ```env
     STRIPE_SECRET_KEY=sk_test_...
     ```
   - Update `client/.env`:
     ```env
     VITE_STRIPE_PUBLIC_KEY=pk_test_...
     ```

### Optional:

4. **Gmail** (for emails)
   - Enable 2FA
   - Generate App Password
   - Update `server/.env`:
     ```env
     EMAIL_USER=your_email@gmail.com
     EMAIL_PASS=your_app_password
     ```

---

## 🐛 Still Having Issues?

### MongoDB Not Running?
```bash
# Install MongoDB (macOS)
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Port Still in Use?
```bash
# Kill everything
pkill -f node
sleep 2

# Try again
npm run dev
```

### Dependencies Missing?
```bash
# Reinstall everything
npm run install-all
```

### Can't Access Landing Page?
1. Check if frontend is running on port 5173
2. Check browser console for errors
3. Clear browser cache
4. Try incognito mode

---

## 📱 URLs Reference

| Service | URL | Status |
|---------|-----|--------|
| Landing Page | http://localhost:5173 | ✅ Ready |
| Products | http://localhost:5173/products | ✅ Ready |
| Login | http://localhost:5173/login | ✅ Ready |
| Register | http://localhost:5173/register | ✅ Ready |
| Backend API | http://localhost:5001/api | ⚠️ Needs MongoDB |
| API Health | http://localhost:5001/api/health | ⚠️ Needs MongoDB |

---

## 🎯 Success Checklist

- [ ] MongoDB is running
- [ ] Backend started on port 5001
- [ ] Frontend started on port 5173
- [ ] Landing page loads
- [ ] No CORS errors
- [ ] Can navigate to /products
- [ ] Can access /register

---

## 📚 Next Steps

1. ✅ **Landing page is ready!**
2. ⚠️ **Configure MongoDB** (local or Atlas)
3. ⚠️ **Configure Cloudinary** (for images)
4. ⚠️ **Configure Stripe** (for payments)
5. ⚠️ **Create admin user**
6. 🎉 **Start testing!**

---

## 🆘 Need Help?

Check these files:
- **TROUBLESHOOTING.md** - Common issues
- **GETTING_STARTED.md** - Detailed setup
- **README.md** - Full documentation
- **WHATS_NEW.md** - New features

---

## 🎉 You're Almost There!

The landing page is built and ready. Just:
1. Start MongoDB
2. Run `npm run dev`
3. Open http://localhost:5173

**Enjoy your new marketplace! 🚀**
