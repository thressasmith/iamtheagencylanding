#!/bin/bash

set -e

echo "🚀 Running first-time setup for iamtheagency-site..."
echo ""

# Check for nvm and use the correct Node version
if command -v nvm &> /dev/null; then
  echo "📦 Setting Node version via nvm..."
  nvm use || echo "⚠️  Could not switch Node version. Make sure Node 20 is installed."
elif [ -f .nvmrc ]; then
  echo "⚠️  .nvmrc found but nvm is not installed. Please use Node 20."
fi

echo ""
echo "📦 Installing dependencies..."
npm install

echo ""
echo "📝 Setting up environment file..."
if [ ! -f .env.local ]; then
  cp .env.local.example .env.local
  echo "✅ Created .env.local from .env.local.example"
  echo "⚠️  Please edit .env.local and add your actual values!"
else
  echo "ℹ️  .env.local already exists, skipping..."
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Edit .env.local with your actual values"
echo "  2. Run: npm run dev"
echo "  3. Open: http://localhost:3000"
echo ""
echo "To initialize git and push to GitHub:"
echo "  ./bin/init_repo.sh https://github.com/USERNAME/iamtheagency-site.git"
echo ""
