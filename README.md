# E-Market Kigali - Full Stack E-Commerce Platform

## Project Overview
A comprehensive e-commerce platform for selling premium bedding and sheets online in Rwanda, built with Vue 3 + Express.js + PostgreSQL.

## Project Structure
```
e-market-kigali/
├── server/                 # Express.js backend
│   ├── models/            # Database models
│   ├── routes/            # API endpoints
│   ├── controllers/       # Business logic
│   ├── middleware/        # Auth & validation
│   ├── utils/             # Helper functions
│   ├── config/            # Database config
│   └── index.js           # Main server file
├── client/                # Vue 3 frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Pinia state management
│   │   ├── router/        # Vue Router config
│   │   ├── assets/        # Styles & images
│   │   └── api/           # Axios instance
│   ├── index.html         # HTML entry point
│   ├── package.json
│   └── vite.config.js
└── .env.example           # Environment variables template

## Installation

### Backend Setup
```bash
cd server
npm install
cp ../.env.example .env
# Update .env with your database credentials
npm start
```

### Frontend Setup
```bash
cd client
npm install
npm run dev
```

## API Endpoints

### Authentication
- POST `/api/auth/signup` - Register user
- POST `/api/auth/login` - Login user
- POST `/api/auth/logout` - Logout
- GET `/api/auth/verify` - Verify token

### Products
- GET `/api/products` - List all products
- GET `/api/products/featured` - Get featured products
- GET `/api/products/:id` - Get product details

### Orders
- POST `/api/orders` - Create order
- GET `/api/orders` - Get user orders
- GET `/api/orders/:id` - Get order details
- PATCH `/api/orders/:id/status` - Update order status

### Admin
- GET `/api/admin/dashboard` - Dashboard stats
- GET `/api/admin/products` - Manage products
- POST `/api/admin/products` - Add product
- PUT `/api/admin/products/:id` - Update product
- DELETE `/api/admin/products/:id` - Delete product
- GET `/api/admin/orders` - All orders
- GET `/api/admin/analytics` - Analytics data

## Features Implemented

### Customer Features ✓
- Product catalog with filters
- Product details with reviews
- Shopping cart (localStorage)
- Checkout process
- Order tracking
- User authentication (sign up/login)
- User profile & order history
- Loyalty points system

### Admin Features ✓
- Dashboard with sales metrics
- Product management (CRUD)
- Order management
- Analytics & reporting
- Inventory alerts

### Technical Features ✓
- Authentication with JWT
- Role-based access control
- Responsive design (Tailwind CSS)
- API error handling
- Database modeling with Sequelize

## Environment Variables (.env)
```
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=emarket_kigali

PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d

FRONTEND_URL=http://localhost:3000
```

## Technologies Used

### Frontend
- Vue 3 (Composition API)
- Vue Router 4
- Pinia (State Management)
- Axios (HTTP Client)
- Tailwind CSS (Styling)
- Vite (Build Tool)

### Backend
- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- JWT Authentication
- Bcrypt (Password Hashing)

## Next Steps

1. **Database Setup**
   - Install PostgreSQL
   - Create database `emarket_kigali`
   - Run `npm start` to sync models

2. **Environment Configuration**
   - Copy `.env.example` to `.env`
   - Update database credentials
   - Add API keys for payments

3. **Payment Integration**
   - Integrate Stripe
   - Integrate PayPal
   - Integrate MTN/Airtel Mobile Money

4. **Additional Features**
   - Email notifications
   - Google Analytics
   - Image upload to cloud storage
   - WhatsApp integration
   - SMS notifications

5. **Deployment**
   - Build frontend: `npm run build`
   - Deploy to Vercel/Netlify
   - Deploy backend to AWS/DigitalOcean/Render
   - Set up CI/CD pipeline

## Support
For issues and questions, reach out via WhatsApp or email.
