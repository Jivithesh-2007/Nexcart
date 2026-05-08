# Getting Started Checklist

## ✅ Installation Complete!
All dependencies are installed and ready to go.

## 🔧 Configuration Checklist

### Step 1: MongoDB Setup (Required)
- [ ] **Option A: Local MongoDB**
  ```bash
  # Install MongoDB
  brew install mongodb-community  # macOS
  # or download from https://www.mongodb.com/try/download/community
  
  # Start MongoDB
  brew services start mongodb-community
  ```

- [ ] **Option B: MongoDB Atlas (Recommended)**
  1. Go to https://www.mongodb.com/cloud/atlas
  2. Create free account
  3. Create cluster (free tier)
  4. Get connection string
  5. Update `MONGO_URI` in `server/.env`

### Step 2: Cloudinary Setup (Required)
- [ ] Sign up at https://cloudinary.com/ (free tier)
- [ ] Get credentials from dashboard:
  - Cloud Name
  - API Key
  - API Secret
- [ ] Update in `server/.env`:
  ```env
  CLOUDINARY_CLOUD_NAME=your_cloud_name
  CLOUDINARY_API_KEY=your_api_key
  CLOUDINARY_API_SECRET=your_api_secret
  ```

### Step 3: Stripe Setup (Required)
- [ ] Sign up at https://stripe.com/
- [ ] Get test API keys from dashboard
- [ ] Update in `server/.env`:
  ```env
  STRIPE_SECRET_KEY=sk_test_...
  ```
- [ ] Update in `client/.env`:
  ```env
  VITE_STRIPE_PUBLIC_KEY=pk_test_...
  ```

### Step 4: Gmail Setup (Optional - for emails)
- [ ] Enable 2FA on Gmail account
- [ ] Generate App Password:
  - Google Account → Security → 2-Step Verification → App Passwords
- [ ] Update in `server/.env`:
  ```env
  EMAIL_USER=your_email@gmail.com
  EMAIL_PASS=your_16_char_app_password
  ```

### Step 5: Create Admin User
- [ ] Start MongoDB
- [ ] Connect using MongoDB Compass or mongosh
- [ ] Run this command:
  ```javascript
  use nexcart
  
  db.users.insertOne({
    name: "Admin",
    email: "admin@nexcart.com",
    password: "$2a$10$YourHashedPassword", // Use bcrypt to hash "admin123"
    role: "admin",
    isBanned: false,
    createdAt: new Date(),
    updatedAt: new Date()
  })
  ```

**Quick Admin Creation Script:**
Create `server/createAdmin.js`:
```javascript
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const createAdmin = async () => {
  const User = mongoose.model('User', new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: String,
    isBanned: Boolean
  }));

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('admin123', salt);
  
  await User.create({
    name: 'Admin',
    email: 'admin@nexcart.com',
    password: hashedPassword,
    role: 'admin',
    isBanned: false
  });
  
  console.log('✅ Admin created: admin@nexcart.com / admin123');
  process.exit();
};

createAdmin();
```

Run: `node server/createAdmin.js`

## 🚀 Start the Application

### Option 1: Run Both (Recommended)
```bash
npm run dev
```
- Backend: http://localhost:5000
- Frontend: http://localhost:5173

### Option 2: Run Separately
```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

## 🧪 Test the Application

### 1. Test as Buyer
- [ ] Go to http://localhost:5173
- [ ] Click "Register"
- [ ] Register as Buyer
- [ ] Browse products (will be empty initially)

### 2. Test as Seller
- [ ] Register as Seller
- [ ] Fill in business details
- [ ] Wait for admin approval (next step)

### 3. Test as Admin
- [ ] Login with admin@nexcart.com / admin123
- [ ] Go to Admin Dashboard
- [ ] Approve pending seller
- [ ] Create categories:
  - Electronics
  - Clothing
  - Books
  - Home & Garden

### 4. Add Products (as Seller)
- [ ] Login as approved seller
- [ ] Go to "Add Product"
- [ ] Upload images (requires Cloudinary)
- [ ] Fill product details
- [ ] Submit

### 5. Make a Purchase (as Buyer)
- [ ] Login as buyer
- [ ] Browse products
- [ ] Add to cart
- [ ] Checkout
- [ ] Use test card: `4242 4242 4242 4242`
- [ ] Any future date, any CVC
- [ ] Complete purchase

### 6. Manage Orders (as Seller)
- [ ] Login as seller
- [ ] View orders
- [ ] Update order status
- [ ] Check if buyer receives real-time notification

## 📊 Features to Test

### Buyer Features
- [ ] Product search and filters
- [ ] Add to cart
- [ ] Update cart quantities
- [ ] Checkout with Stripe
- [ ] View order history
- [ ] Submit product review
- [ ] Real-time order updates

### Seller Features
- [ ] Dashboard analytics
- [ ] Add product with images
- [ ] Edit product
- [ ] Delete product
- [ ] View orders
- [ ] Update order status
- [ ] Low stock alerts

### Admin Features
- [ ] View analytics
- [ ] Manage users
- [ ] Ban/unban users
- [ ] Approve sellers
- [ ] Reject sellers
- [ ] Create categories
- [ ] Edit categories
- [ ] Delete categories

## 🐛 Common Issues

### "Cannot connect to MongoDB"
```bash
# Check if MongoDB is running
brew services list  # macOS

# Start MongoDB
brew services start mongodb-community
```

### "Cloudinary upload failed"
- Verify credentials in server/.env
- Check if you're using correct values from dashboard
- Ensure no extra spaces in .env file

### "Stripe payment failed"
- Use test card: 4242 4242 4242 4242
- Verify you're using test keys (sk_test_ and pk_test_)
- Check both server/.env and client/.env

### "Email not sending"
- This is optional, app works without it
- Verify Gmail App Password (not regular password)
- Enable 2FA first

## 📚 Next Steps

1. **Customize the Design**
   - Update colors in `client/tailwind.config.js`
   - Modify components in `client/src/components/`

2. **Add More Features**
   - Wishlist functionality
   - Product comparison
   - Advanced search
   - Seller ratings
   - Coupon codes

3. **Deploy to Production**
   - See README.md for deployment guide
   - Use MongoDB Atlas
   - Switch to Stripe live keys
   - Deploy backend to Railway/Render
   - Deploy frontend to Vercel/Netlify

## 🎉 You're All Set!

Your multi-vendor e-commerce platform is ready to use. Start by configuring the services above, then test all features.

**Need help?** Check:
- README.md - Complete documentation
- SETUP_GUIDE.md - Detailed setup instructions
- PROJECT_SUMMARY.md - What's been built

---

**Happy building! 🚀**
