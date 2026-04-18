#!/bin/bash

# Zomato Clone Setup Script for Linux/Mac

echo "========================================"
echo " Zomato Clone - Installation Setup"
echo "========================================"
echo ""

echo "Step 1: Installing Backend Dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "Error installing backend dependencies"
    exit 1
fi
cd ..
echo "Backend dependencies installed successfully!"
echo ""

echo "Step 2: Installing Frontend Dependencies..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "Error installing frontend dependencies"
    exit 1
fi
cd ..
echo "Frontend dependencies installed successfully!"
echo ""

echo "========================================"
echo "Setup completed successfully!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Make sure MySQL is running"
echo "2. Import database schema:"
echo "   mysql -u root -p zomato_clone < database_schema.sql"
echo "3. Start Backend: cd backend && npm start"
echo "4. Start Frontend: cd frontend && npm run dev"
echo ""
echo "Backend will run on: http://localhost:5000"
echo "Frontend will run on: http://localhost:3000"
echo ""