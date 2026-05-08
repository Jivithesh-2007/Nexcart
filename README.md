# Nexcart - Multi-Vendor E-Commerce Marketplace

A production-grade, full-stack multi-vendor e-commerce marketplace built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## 🚀 Features

### User Roles & Permissions

#### 👤 Buyer
- Browse products with advanced search, filter, and pagination
- Add products to cart and manage quantities
- Secure checkout with Stripe payment integration
- View order history and track order status in real-time
- Submit product reviews and ratings

#### 🏪 Seller
- Dedicated seller dashboard with analytics
- Product CRUD operations with multi-image upload
- View and manage orders (update status)
- Revenue tracking with interactive charts (Recharts)
- Low-stock alerts and inventory management
- Seller application system (requires admin approval)

#### 👨‍💼 Admin
- Platform-wide analytics dashboard
- User management (ban/unban users)
- Seller application approval/rejection system
- Category management with image upload
- View all orders and platform statistics

### Core Features
- **Authentication**: JWT-based auth with access & refresh token rotation
- **Real-time Updates**: Socket.io for live order status notifications
- **Payment Processing**: Stripe Payment Intent API with webhooks
- **File Uploads**: Cloudinary integration for images
- **Email Notifications**: Nodemailer for transactional emails
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **State Management**: Redux Toolkit for predictable state
- **API Features**: Search, filter, sort, pagination on products

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite
- **Redux Toolkit** for state management
- **React Router v6** for routing
- **Tailwind CSS** for styling
- **Stripe React** for payment UI
- **Socket.io Client** for real-time features
- **React Hot Toast** for notifications
- **Recharts** for data visualization
- **Axios** for API calls

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Stripe** for payments
- **Cloudinary** for image storage
- **Socket.io** for real-time communication
- **Nodemailer** for emails
- **Express Validator** for input validation
- **Multer** for file uploads
- **Bcrypt** for password hashing

## 📁 Project Structure

```
Nexcart/
├── client/                    # React frontend
│   ├── src/
│   │   ├── api/              # API call functions
│   │   ├── app/              # Redux store
│   │   ├── components/       # Reusable components
│   │   ├── features/         # Redux slices
│   │   ├── pages/            # Page components
│   │   ├── utils/            # Utility functions
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/                    # Express backend
│   ├── config/               # Configuration files
│   ├── controllers/          # Route controllers
│   ├── middleware/           # Custom middleware
│   ├── models/               # Mongoose models
│   ├── routes/               # API routes
│   ├── socket/               # Socket.io handlers
│   ├── utils/                # Utility functions
│   ├── server.js
│   └── package.json
│
└── README.md
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Cloudinary account
- Stripe account
- Gmail account (for email)

### 1. Clone the repository
```bash
git clone <repository-url>
cd Nexcart
```

### 2. Install dependencies
```bash
# Install root dependencies
npm install

# Install server dependencies
npm run install-server

# Install client dependencies
npm run install-client

# Or install all at once
npm run install-all
```

### 3. Environment Variables

#### Server (.env in /server directory)
Create a `.env` file in the `server` directory:

```env
PORT=5000
NODE_ENV=development

# Database
MONGO_URI=mongodb://localhost:27017/nexcart

# JWT Secrets (generate random 32+ character strings)
JWT_ACCESS_SECRET=your_access_token_secret_here_min_32_chars
JWT_REFRESH_SECRET=your_refresh_token_secret_here_min_32_chars

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Client URL
CLIENT_URL=http://localhost:5173

# Email (Gmail SMTP)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_specific_password
```

#### Client (.env in /client directory)
Create a `.env` file in the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key
VITE_SOCKET_URL=http://localhost:5000
```

### 4. Setup External Services

#### MongoDB
- Install MongoDB locally or create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Update `MONGO_URI` in server .env

#### Cloudinary
1. Create account at [Cloudinary](https://cloudinary.com/)
2. Get your Cloud Name, API Key, and API Secret from dashboard
3. Update credentials in server .env

#### Stripe
1. Create account at [Stripe](https://stripe.com/)
2. Get test API keys from dashboard
3. Update `STRIPE_SECRET_KEY` and `STRIPE_PUBLIC_KEY`
4. For webhooks (optional in development):
   - Install Stripe CLI
   - Run `stripe listen --forward-to localhost:5000/api/orders/webhook`
   - Copy webhook secret to `STRIPE_WEBHOOK_SECRET`

#### Gmail SMTP
1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password: Google Account → Security → App Passwords
3. Use your email and app password in server .env

### 5. Run the application

#### Development mode (runs both client and server)
```bash
npm run dev
```

#### Run separately
```bash
# Server only (http://localhost:5000)
npm run server

# Client only (http://localhost:5173)
npm run client
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Seller)
- `PUT /api/products/:id` - Update product (Seller)
- `DELETE /api/products/:id` - Delete product (Seller)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart/:itemId` - Update cart item
- `DELETE /api/cart/:itemId` - Remove from cart

### Orders
- `POST /api/orders/create-payment-intent` - Create Stripe payment intent
- `POST /api/orders` - Create order
- `GET /api/orders/my` - Get buyer's orders
- `PUT /api/orders/:id/status` - Update order status (Seller)

### Admin
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id/ban` - Ban/unban user
- `GET /api/admin/sellers/pending` - Get pending sellers
- `PUT /api/admin/sellers/:id/approve` - Approve/reject seller
- `GET /api/admin/analytics` - Get platform analytics

## 🔐 Security Features

- JWT access & refresh token rotation
- HTTP-only cookies for refresh tokens
- Password hashing with bcrypt
- Input validation with express-validator
- CORS configuration
- Role-based access control
- Protected routes

## 🧪 Testing

### Test Stripe Payment
Use Stripe test cards:
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- Any future expiry date and any 3-digit CVC

## 🚀 Deployment

### Backend (Heroku/Railway/Render)
1. Set all environment variables
2. Ensure `NODE_ENV=production`
3. Deploy server directory

### Frontend (Vercel/Netlify)
1. Build: `npm run build`
2. Set environment variables
3. Deploy client/dist directory

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGO_URI format
- Verify network access (Atlas)

### Stripe Payment Fails
- Verify API keys (test vs live)
- Check webhook secret
- Use test card numbers

### Email Not Sending
- Verify Gmail app password
- Check EMAIL_USER and EMAIL_PASS

## 📄 License

MIT

---

**Built with ❤️ using the MERN Stack**