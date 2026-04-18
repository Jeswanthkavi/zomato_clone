# Quick Start Guide

## 🚀 5-Minute Setup

### Prerequisites
- Node.js installed
- MySQL Server running
- Terminal/Command Prompt

### Step 1: Setup Database (2 minutes)

#### Option A: MySQL Command Line
```bash
mysql -u root -p
```
Then copy-paste the entire contents of `database_schema.sql`

#### Option B: Using MySQL Client/Workbench
- Open database client
- Create new query
- Copy contents of `database_schema.sql`
- Execute

### Step 2: Install Dependencies (2 minutes)

#### Windows
```cmd
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

#### Mac/Linux
```bash
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

Or run the setup scripts:
- Windows: `setup.bat`
- Mac/Linux: `chmod +x setup.sh && ./setup.sh`

### Step 3: Start Application (1 minute)

#### Terminal 1 - Backend
```bash
cd backend
npm start
```
✅ You should see: `🚀 Server running on port 5000`

#### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```
✅ Browser will open to `http://localhost:3000`

## 🎮 Testing the App

1. **Create Account**
   - Click "Sign Up"
   - Fill in name, email, phone, password
   - Submit

2. **Browse Restaurants**
   - Search or filter by cuisine
   - Click on a restaurant

3. **Add Items to Cart**
   - Click "Add +" buttons
   - View cart items

4. **Apply Coupon**
   - Go to Cart → Checkout
   - Try coupon: `WELCOME50`

5. **Place Order**
   - Enter delivery address
   - Select payment mode
   - Click "Place Order"

6. **View Orders**
   - Click "My Orders" in navbar

## 💾 Sample Credentials (Optional)

If you want to test with pre-made data, run this SQL after database creation:

```sql
INSERT INTO users (name, email, phone, password_hash) VALUES
('Test User', 'test@example.com', '9876543210', '$2a$10$...'); -- Password: password123
```

Or simply create a new account via the signup page!

## 🔧 Troubleshooting

### Issue: Port 5000/3000 already in use
**Solution:** 
- Backend: Change `PORT` in `backend/.env`
- Frontend: Add flag to vite: `vite --port 3001`

### Issue: MySQL connection error
**Solution:** Check `backend/.env` credentials:
- DB_HOST=localhost
- DB_USER=root
- DB_PASSWORD=your_password
- DB_NAME=zomato_clone

### Issue: npm install fails
**Solution:**
```bash
# Clear cache and retry
npm cache clean --force
npm install
```

### Issue: "Cannot find module" error
**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json  # Mac/Linux
rmdir /s node_modules & del package-lock.json  # Windows
npm install
```

## 📱 Features Walkthrough

### Restaurant Browsing
- View all restaurants
- Search by name
- Filter by cuisine type
- See ratings and delivery cost

### Menu Management
- View restaurant menu
- See item details (price, veg/non-veg)
- Easy add to cart with quantity

### Shopping Cart
- Add/remove items
- Update quantities
- Automatic cart total calculation
- Clear cart functionality

### Checkout
- Enter delivery address
- Apply discount coupons
- Multiple payment modes
- Order summary with taxes & delivery fee

### Order History
- View all past orders
- Order status tracking
- Restaurant name and total cost
- Order timestamp

## 🗂️ Project Structure

```
├── backend/              # Express.js API
│   ├── controllers/      # Business logic
│   ├── routes/           # API endpoints
│   ├── middleware/       # Auth & validation
│   ├── config/          # Database config
│   └── server.js        # Express app
├── frontend/            # React + Vite
│   ├── src/
│   │   ├── pages/       # Page components
│   │   ├── components/  # Reusable components
│   │   ├── context/     # State management
│   │   └── api/         # API calls
│   └── index.html       # Entry HTML
└── database_schema.sql  # Database setup
```

## 🎯 Default Test Data

### Restaurants (5)
1. Pizza Palace - Italian
2. Burger Junction - American
3. Sushi Master - Japanese
4. Curry House - Indian
5. Dragon Wok - Chinese

### Menu Items (15)
Sample items across all restaurants with pricing

### Coupons (3)
- WELCOME50: 50% off (max ₹200)
- ZOMATOIT: 30% off (max ₹150)
- FOODIE20: 20% off (max ₹100)

## 📖 API Documentation

See full API docs in `README.md`

### Quick Reference

```
Auth:
POST /api/auth/signup
POST /api/auth/login

Browse:
GET /api/restaurants
GET /api/restaurants/:id
GET /api/menu/:restaurantId

Orders:
POST /api/orders (protected)
GET /api/orders/my (protected)

Coupons:
POST /api/coupons/validate
```

## ✨ Tips & Tricks

1. Check browser console (F12) for errors
2. Check browser Network tab for API calls
3. Use Redux DevTools extension for state debugging
4. Common ports: 3000, 5000, 3001, 5001 if conflicts
5. Clear browser cache if styling looks wrong

## 🚀 You're Ready!

Your Zomato clone is ready to use! 

Enjoy! 🍕🍔🍜

For detailed setup, see `README.md`