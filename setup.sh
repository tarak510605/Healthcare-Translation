#!/bin/bash

# Healthcare Translation App - Quick Setup Script
# This script helps you set up the project quickly

echo "🏥 Healthcare Translation App - Setup Script"
echo "============================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js 18.0 or higher from: https://nodejs.org"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed!"
    exit 1
fi

echo "✅ npm version: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "⚠️  .env.local file not found!"
    echo "Creating .env.local from .env.example..."
    cp .env.example .env.local
    echo "✅ Created .env.local"
    echo ""
    echo "🔑 IMPORTANT: Edit .env.local and add your Hugging Face API token"
    echo "   Get your token from: https://huggingface.co/settings/tokens"
    echo ""
else
    echo "✅ .env.local file exists"
    echo ""
fi

echo "============================================="
echo "🎉 Setup Complete!"
echo ""
echo "Next steps:"
echo "1. Edit .env.local and add your Hugging Face API token"
echo "2. Run: npm run dev"
echo "3. Open: http://localhost:3000"
echo ""
echo "For deployment instructions, see DEPLOYMENT.md"
echo "============================================="
