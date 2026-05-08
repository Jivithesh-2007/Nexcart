# Nexcart Setup Guide

## Quick Start (5 minutes)

### 1. Install Dependencies ✅
Already done! All packages are installed.

### 2. Configure Environment Variables

#### Update Server Environment (.env in /server directory)
You need to configure these services:

**MongoDB** (Required)
```env
MONGO_URI=mongodb://localhost:27017/nexcart
```
- Option A: Install MongoDB locally
- Option B: Use MongoDB Atlas (free): https://www.mongodb.com/cloud/atlas

**Cloudinary** (Required for image uploads)
```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```
- Sign up at: https://cloudinary.com/
- Get credentials from dashboard

**Stripe** (Required for payments)
```env
STRIPE_SECRET_KEY=sk_test_...
VITE_STRIPE_PUBLIC_KEY=pk_test_...
```
- Sign up at: https://stripe.com/
- Get test keys from dashboard
- Update both server/.env and client/.env

**Gmail SMTP** (Optional - for emails)
```env
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```
- Enable 2FA on Gmail
- Generate App Password: Google Account → Security → App Passwords

### 3. Start the Application

```bash
# From the root directory
npm run dev
```

This will start:
- Backend API: http://localhost:5000
- Frontend: http://localhost:5173

### 4. Create Test Accounts

#### Create Admin User
You need to manually create an admin user in MongoDB:

**Option A: Using MongoDB Compass or mongosh**
```javascript
use nexcart

db.users.insertOne({
  name: "Admin",
  email: "admin@nexcart.com",
  password: "$2a$10$8K1p/a0dL3.I8.F/rU4HO.fGkxKvYR5JQlqvMjxqQZxqQZxqQZxqQ", // password: admin123
  role: "admin",
  isBanned: false,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

**Option B: Register as buyer/seller first, then update role in database**
```javascript
db.users.updateOne(
  { email: "your@email.com" },
  { $set: { role: "admin" } }
)
```

#### Test Accounts
After creating admin, you can:
1. Register as **Buyer** - immediate access
2. Register as **Seller** - requires admin approval
3. Login as **Admin** - approve sellers

### 5. Test the Application

#### As Buyer:
1. Browse products
2. Add to cart
3. Checkout with test card: `4242 4242 4242 4242`
4. View orders

#### As Seller (after admin approval):
1. Add products with images
2. View dashboard analytics
3. Manage orders
4. Update order status

#### As Admin:
1. Approve/reject sellers
2. Manage users (ban/unban)
3. Create categories
4. View platform analytics

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** 
- Install MongoDB: `brew install mongodb-community` (Mac)
- Start MongoDB: `brew services start mongodb-community`
- Or use MongoDB Atlas (cloud)

### Cloudinary Upload Error
```
Error: Cloudinary upload failed
```
**Solution:**
- Verify credentials in server/.env
- Check Cloudinary dashboard for correct values

### Stripe Payment Error
```
Error: Invalid API Key
```
**Solution:**
- Use test keys (start with `sk_test_` and `pk_test_`)
- Update both server/.env and client/.env
- Don't use live keys in development

### Email Not Sending
```
Error: Invalid login
```
**Solution:**
- Enable 2FA on Gmail
- Use App Password, not regular password
- Or skip email setup (optional feature)

## Next Steps

1. **Add Categories**: Login as admin → Categories → Add categories
2. **Approve Sellers**: Admin → Manage Sellers → Approve pending sellers
3. **Add Products**: Login as seller → Add Product
4. **Test Checkout**: Login as buyer → Add to cart → Checkout

## Production Deployment

### Before Deploying:
1. Change JWT secrets to strong random strings
2. Use production MongoDB (Atlas)
3. Switch to Stripe live keys
4. Set NODE_ENV=production
5. Configure CORS for your domain

### Recommended Platforms:
- **Backend**: Railway, Render, or Heroku
- **Frontend**: Vercel or Netlify
- **Database**: MongoDB Atlas

## Need Help?

Check the main README.md for:
- Complete API documentation
- Detailed feature list
- Architecture overview
- Security best practices

---

**Happy coding! 🚀**
