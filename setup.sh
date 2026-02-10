#!/bin/bash

# FocusZen Quick Start Script

echo "🎯 FocusZen - Starting Development Environment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16+"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm"
    exit 1
fi

echo "✅ Node.js and npm found"

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

# Check if .env exists in backend
if [ ! -f backend/.env ]; then
    echo "⚠️  Creating backend/.env from .env.example"
    cp backend/.env.example backend/.env
    echo "📝 Please edit backend/.env with your MongoDB URI and JWT secret"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "🚀 To start the application, run:"
echo "   npm run dev"
echo ""
echo "📚 For more information, see SETUP.md"
echo ""
echo "Backend:  http://localhost:5000"
echo "Frontend: http://localhost:5173"
echo ""
