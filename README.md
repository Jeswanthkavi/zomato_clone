# Zomato Clone - Full Stack Application

A complete food delivery clone application built with React, Vite, Express, and MySQL.

## Features

- ✅ User Authentication (Signup/Login)
- ✅ Browse Restaurants
- ✅ Filter by Cuisine
- ✅ Add Items to Cart
- ✅ Apply Coupons
- ✅ Checkout & Payments
- ✅ Order History
- ✅ Responsive Design

## Tech Stack

### Frontend
- React 18
- Vite
- React Router v6
- Axios
- React Hot Toast
- CSS3

### Backend
- Node.js / Express
- MySQL
- JWT Authentication
- bcryptjs for password hashing

## Project Setup

### Prerequisites
- Node.js (v14+)
- MySQL Server running
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create MySQL Database**
   - Open MySQL client or phpMyAdmin
   - Run the SQL schema: `database_schema.sql`
   
```bash
mysql -u root -p < ../database_schema.sql
```

4. **Configure Environment**
   - Update `.env` file if needed (default config is in backend/.env)

5. **Start Backend Server**
```bash
npm start
# or for development with auto-reload
npm run dev  # if nodemon is installed
```

Backend will run on: http://localhost:5000

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure Environment**
   - `.env` file is already configured
   - Update `VITE_API_URL` if backend runs on different port

4. **Start Development Server**
```bash
npm run dev
```

Frontend will open at: http://localhost:3000

5. **Build for Production**
```bash
npm run build
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Restaurants
- `GET /api/restaurants` - List all restaurants
- `GET /api/restaurants?search=name` - Search restaurants
- `GET /api/restaurants?cuisine=type` - Filter by cuisine
- `GET /api/restaurants/:id` - Get restaurant details

### Menu
- `GET /api/menu/:restaurantId` - Get menu items for restaurant

### Orders
- `POST /api/orders` - Place new order (protected)
- `GET /api/orders/my` - Get user's orders (protected)

### Coupons
- `POST /api/coupons/validate` - Validate coupon code

## Database Schema

### Tables
- `users` - User accounts
- `restaurants` - Restaurant information
- `menu_items` - Food items with pricing
- `addresses` - Delivery addresses
- `coupons` - Discount coupons
- `orders` - Order records
- `order_items` - Items in each order

## Test Data

Sample data is automatically inserted:
- 5 Restaurants (Pizza, Burger, Sushi, Indian, Chinese)
- 15 Menu Items
- 3 Coupons: WELCOME50, ZOMATOIT, FOODIE20

## Login Credentials

After running the database schema, you can create an account via signup or use:
- Email: test@example.com
- Password: password123

## Common Issues & Solutions

### 1. Database Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```
- Make sure MySQL is running
- Check DB_HOST, DB_USER, DB_PASSWORD in backend/.env

### 2. Port Already in Use
- Backend: Change PORT in backend/.env
- Frontend: Add `--port 3001` to vite command

### 3. CORS Error
- Check backend server.js has cors() middleware
- Verify frontend API URL matches backend URL

### 4. Module Not Found
- Delete node_modules and package-lock.json
- Run `npm install` again

## Project Structure

```
zomato_clone/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── restaurantController.js
│   │   ├── menuController.js
│   │   ├── orderController.js
│   │   └── couponController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── restaurants.js
│   │   ├── menu.js
│   │   ├── orders.js
│   │   └── coupons.js
│   ├── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── RestaurantCard.jsx
│   │   │   ├── MenuItem.jsx
│   │   │   ├── CartSidebar.jsx
│   │   │   └── OrderStatusBadge.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── RestaurantPage.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   └── Orders.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── .env
│   └── package.json
├── database_schema.sql
├── .gitignore
└── README.md
```

## Next Steps / Future Enhancements

- [ ] Payment gateway integration
- [ ] Real-time order tracking
- [ ] Restaurant admin panel
- [ ] Email notifications
- [ ] User ratings & reviews
- [ ] Multiple address support
- [ ] Order tracking with map
- [ ] Push notifications
- [ ] Mobile app (React Native)
- [ ] Admin dashboard

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT

---

**Happy Coding! 🚀**