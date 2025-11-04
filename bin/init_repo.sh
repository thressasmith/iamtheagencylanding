#!/bin/bash

set -e

echo "🚀 Initializing git repository..."

# Initialize git if not already initialized
if [ ! -d .git ]; then
  git init
  echo "✅ Git repository initialized"
else
  echo "ℹ️  Git repository already exists"
fi

# Add all files
git add .

# Create initial commit
if git diff --cached --quiet; then
  echo "ℹ️  No changes to commit"
else
  git commit -m "chore: bootstrap iamtheagency-site"
  echo "✅ Initial commit created"
fi

# Rename branch to main
git branch -M main
echo "✅ Branch renamed to main"

# Check if remote URL was provided
if [ -z "$1" ]; then
  echo ""
  echo "📝 To push to GitHub, create a new repository and run:"
  echo ""
  echo "   git remote add origin <your-repo-url>"
  echo "   git push -u origin main"
  echo ""
  echo "Or run this script again with your repo URL:"
  echo ""
  echo "   ./bin/init_repo.sh https://github.com/USERNAME/iamtheagency-site.git"
  echo ""
else
  REMOTE_URL="$1"

  # Check if origin already exists
  if git remote get-url origin >/dev/null 2>&1; then
    echo "ℹ️  Remote 'origin' already exists. Updating URL..."
    git remote set-url origin "$REMOTE_URL"
  else
    git remote add origin "$REMOTE_URL"
  fi

  echo "✅ Remote 'origin' set to: $REMOTE_URL"

  # Push to remote
  echo "📤 Pushing to remote..."
  git push -u origin main

  echo ""
  echo "🎉 Repository initialized and pushed successfully!"
  echo ""
fi
