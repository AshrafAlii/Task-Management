#!/bin/bash
# TaskFlow Setup Script
set -e

echo "🚀 Setting up TaskFlow Task Management System..."
echo ""

# Backend setup
echo "📦 Installing backend dependencies..."
cd backend
npm install

echo "🗄️  Setting up database..."
npx prisma generate
npx prisma migrate dev --name init

cd ..

# Frontend setup
echo "📦 Installing frontend dependencies..."
cd frontend
npm install

cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "To start the application:"
echo ""
echo "  Terminal 1 (Backend):"
echo "    cd backend && npm run dev"
echo ""
echo "  Terminal 2 (Frontend):"
echo "    cd frontend && npm run dev"
echo ""
echo "  Then open http://localhost:3000 in your browser"
echo ""
