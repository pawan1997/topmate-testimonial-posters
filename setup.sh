#!/bin/bash

# Topmate Testimonial Posters - Setup Script
# This script sets up the development environment for the Remotion project

set -e

echo "🚀 Setting up Topmate Testimonial Posters..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Clean up any existing artifacts
echo "🧹 Cleaning up existing files..."
rm -rf node_modules package-lock.json out .remotion

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create necessary directories
echo "📁 Creating project structure..."
mkdir -p assets out

# Check if assets exist
if [ ! -f "assets/topmatelogo.svg" ]; then
    echo "⚠️  Warning: assets/topmatelogo.svg not found. Please add your logo file."
fi

# Verify TypeScript compilation
echo "🔍 Checking TypeScript compilation..."
npx tsc --noEmit

echo "✅ Setup complete!"
echo ""
echo "🎯 Next steps:"
echo "   1. Run 'npm start' to start the development server"
echo "   2. Open http://localhost:3000 in your browser"
echo "   3. Edit props in the Remotion Studio panel"
echo "   4. Export PNG posters using the export button"
echo ""
echo "📚 For more information, see README.md" 